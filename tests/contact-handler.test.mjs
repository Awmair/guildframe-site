import test from "node:test";
import assert from "node:assert/strict";
import { onRequest } from "../functions/api/contact.ts";

const environment = { SENDER_API_KEY: "test-server-secret", SENDER_FROM_EMAIL: "umair@guildframe.com", TURNSTILE_SECRET_KEY: "test-turnstile-secret" };
const details = { name: "Test Creator", email: "creator@example.com", game_category: "Board game", service_interest: "Campaign copy and design", message: "Please help with our launch.", "cf-turnstile-response": "test-browser-token" };
function request(fields = details, options = {}) {
  return new Request("https://guildframe.com/api/contact", { method: "POST", headers: { Origin: "https://guildframe.com", Accept: "application/json", "Content-Type": "application/json", ...options.headers }, body: options.body ?? JSON.stringify(fields) });
}
function mockFetch(t, implementation, verification = () => Response.json({ success: true, hostname: "guildframe.com", action: "contact" })) {
  const calls = [];
  calls.verifications = [];
  t.mock.method(globalThis, "fetch", async (url, options) => { if(String(url).includes("/turnstile/v0/siteverify")){calls.verifications.push(JSON.parse(options.body));return verification(url,options);} calls.push({ url: String(url), options, body: options?.body ? JSON.parse(options.body) : undefined }); return implementation(url, options, calls.length); });
  return calls;
}
const accepted = () => Response.json({ success: true, emailId: "test-email-id" });

test("contact protection cannot silently switch off when its secret is missing", async t => {
  const calls = mockFetch(t, accepted);
  const response = await onRequest({ request: request(), env: { ...environment, TURNSTILE_SECRET_KEY: undefined } });
  assert.equal(response.status, 503);
  assert.equal(calls.length, 0, "an unverified submission must never reach the mail provider");
});

test("delivers to a fixed inbox, escapes HTML and keeps the credential server-side", async t => {
  const calls = mockFetch(t, accepted);
  const response = await onRequest({ request: request({ ...details, name: '<img src=x onerror="alert(1)">', message: "<script>bad()</script>\nA real project question.", to: "attacker@example.com", _subject: "Injected subject" }), env: environment });
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.ok, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.sender.net/v2/message/send");
  assert.equal(calls[0].options.headers.Authorization, "Bearer test-server-secret");
  assert.deepEqual(calls[0].body.to, { email: "umair@guildframe.com", name: "Umair" });
  assert.equal(calls[0].body.from.email, "umair@guildframe.com");
  assert.equal(calls[0].body.headers["Reply-To"], "creator@example.com");
  assert.equal(calls[0].body.subject, "Guildframe: launch enquiry");
  assert.ok(calls[0].body.html.includes("&lt;script&gt;"));
  assert.ok(!calls[0].body.html.includes("<script>"));
  assert.ok(calls[0].body.text.includes("<script>bad()</script>"));
  assert.ok(!JSON.stringify(result).includes("test-server-secret"));
  assert.equal(response.headers.get("Cache-Control"), "no-store");
});

test("rejects cross-origin and missing-origin requests before contacting Sender", async t => {
  const calls = mockFetch(t, accepted);
  for (const headers of [{ Origin: "https://attacker.example" }, { Origin: "null" }, { Origin: "https://guildframe.com", "Sec-Fetch-Site": "cross-site" }]) {
    assert.equal((await onRequest({ request: request(details, { headers }), env: environment })).status, 403);
  }
  const noOrigin = request(); noOrigin.headers.delete("Origin");
  assert.equal((await onRequest({ request: noOrigin, env: environment })).status, 403);
  assert.equal(calls.length, 0);
});

test("provides a safe direct reply action when Sender drops Reply-To", async t => {
  const calls = mockFetch(t, accepted);
  const name = 'A & B <Studio> "Launch"';
  const email = "creator+team&ops@example.com";
  const response = await onRequest({ request: request({ ...details, name, email }), env: environment });
  assert.equal(response.status, 200);
  const payload = calls[0].body;
  const action = payload.html.match(/<a href="([^"]+)"[^>]*>Reply to ([\s\S]*?)<\/a>/);
  assert.ok(action, "missing prominent reply link");
  const target = new URL(action[1]);
  assert.equal(target.protocol, "mailto:");
  assert.equal(decodeURIComponent(target.pathname), email);
  assert.equal(target.searchParams.get("subject"), "Re: your Guildframe project");
  assert.deepEqual([...target.searchParams.keys()], ["subject"]);
  assert.equal(action[2], "A &amp; B &lt;Studio&gt; &quot;Launch&quot;");
  assert.ok(payload.text.includes(`Reply to ${name}: ${email}`));
  assert.ok(payload.text.includes(action[1]));
  assert.equal(payload.headers["Reply-To"], email, "retain the best-effort requested header");
});

test("enforces validation, raw byte limit and form content type", async t => {
  const calls = mockFetch(t, accepted);
  for (const fields of [{ ...details, email: "person@example.com\r\nBcc: attacker@example.com" }, { ...details, message: " " }, { ...details, service_interest: "" }, { ...details, project_link: "javascript:alert(1)" }, { ...details, message: "a".repeat(6001) }]) {
    assert.equal((await onRequest({ request: request(fields), env: environment })).status, 422);
  }
  assert.equal((await onRequest({ request: request({}, { body: "x".repeat(32769) }), env: environment })).status, 413);
  assert.equal((await onRequest({ request: request({}, { body: "{}", headers: { "Content-Length": "999999" } }), env: environment })).status, 413);
  assert.equal((await onRequest({ request: request({}, { body: "text", headers: { "Content-Type": "text/plain" } }), env: environment })).status, 415);
  assert.equal(calls.length, 0);
});

test("accepts the existing multipart form and rejects duplicate fields and files", async t => {
  const calls = mockFetch(t, accepted);
  const makeForm = () => { const form = new FormData(); for (const [key, value] of Object.entries(details)) form.set(key, value); return form; };
  const makeRequest = body => new Request("https://guildframe.com/api/contact", { method: "POST", headers: { Origin: "https://guildframe.com", Accept: "application/json" }, body });
  assert.equal((await onRequest({ request: makeRequest(makeForm()), env: environment })).status, 200);
  const duplicate = makeForm(); duplicate.append("email", "different@example.com");
  assert.equal((await onRequest({ request: makeRequest(duplicate), env: environment })).status, 400);
  const attachment = makeForm(); attachment.set("upload", new Blob(["file"]), "upload.txt");
  assert.equal((await onRequest({ request: makeRequest(attachment), env: environment })).status, 400);
  assert.equal(calls.length, 1);
});

test("silently drops honeypot submissions without sending or enrolling anyone", async t => {
  const calls = mockFetch(t, accepted);
  const response = await onRequest({ request: request({ ...details, _gotcha: "spam" }), env: environment });
  assert.equal(response.status, 200);
  assert.equal(calls.length, 0);
});

test("provider rejection, unavailable credentials and transport failure never report success or retry", async t => {
  const calls = mockFetch(t, (_url, _options, attempt) => {
    if (attempt === 1) return Response.json({ success: false, error: "private provider detail" }, { status: 403 });
    throw new Error("private token or transport detail");
  });
  const failed = await onRequest({ request: request(), env: environment });
  assert.equal(failed.status, 502);
  assert.ok(!(await failed.text()).includes("private provider detail"));
  assert.equal((await onRequest({ request: request(), env: {} })).status, 503);
  const unavailable = await onRequest({ request: request(), env: environment });
  assert.equal(unavailable.status, 503);
  assert.ok(!(await unavailable.text()).includes("private token"));
  assert.equal(calls.length, 2);
});

for (const field of ["{{lead_status}}", "{$lead_status}"]) {
test(`updates an existing matching subscriber using ${field}, preserving suppression and groups`, async t => {
  const calls = mockFetch(t, (_url, _options, attempt) => attempt === 1 ? accepted() : attempt === 2 ? Response.json({ data: { id: "existing-id", email: details.email, status: { email: "unsubscribed" } } }) : Response.json({ success: true }));
  const pending = [];
  const response = await onRequest({ request: request(), env: { ...environment, SENDER_LEAD_STATUS_FIELD: field }, waitUntil: promise => pending.push(promise) });
  assert.equal(response.status, 200);
  await Promise.all(pending);
  assert.equal(calls.length, 3);
  assert.equal(calls[1].url, "https://api.sender.net/v2/subscribers/creator%40example.com");
  assert.equal(calls[2].url, "https://api.sender.net/v2/subscribers/existing-id");
  assert.equal(calls[2].options.method, "PATCH");
  assert.deepEqual(calls[2].body, { fields: { [field]: "active_enquiry" }, trigger_automation: false });
});
}

test("invalid custom field configuration never makes a subscriber request", async t => {
  const calls = mockFetch(t, accepted);
  const response = await onRequest({ request: request(), env: { ...environment, SENDER_LEAD_STATUS_FIELD: "{{lead_status}}:invalid" } });
  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.sender.net/v2/message/send");
});

test("an unknown subscriber stays outside marketing and lookup failures do not undo sent mail", async t => {
  let lookupStatus = 404;
  const calls = mockFetch(t, (_url, _options, attempt) => attempt % 2 ? accepted() : Response.json({ error: "Lookup unavailable" }, { status: lookupStatus }));
  for (const status of [404, 500]) {
    lookupStatus = status;
    const response = await onRequest({ request: request(), env: { ...environment, SENDER_LEAD_STATUS_FIELD: "{{lead_status}}" } });
    assert.equal(response.status, 200);
  }
  assert.equal(calls.length, 4);
  assert.ok(calls.every(call => call.url.endsWith("/message/send") || call.options.method === undefined));
});

test("missing, rejected, replayed, wrong-host and wrong-action tokens never reach Sender", async t => {
  let result = { success: false, "error-codes": ["timeout-or-duplicate"] };
  const calls = mockFetch(t, accepted, () => Response.json(result));
  const missing = await onRequest({ request: request({ ...details, "cf-turnstile-response": "" }), env: environment });
  assert.equal(missing.status, 422);
  assert.equal(calls.verifications.length, 0);
  for (const invalid of [result, {success:true, hostname:"attacker.example", action:"contact"}, {success:true, hostname:"guildframe.com", action:"signup"}, {success:true, hostname:"guildframe.com"}]) {
    result = invalid;
    assert.equal((await onRequest({request:request(),env:environment})).status,422);
  }
  assert.equal(calls.length,0);
  assert.equal(calls.verifications.length,4);
  assert.equal(calls.verifications[0].secret,"test-turnstile-secret");
});

test("verification service failure fails closed without sending email", async t => {
  const calls = mockFetch(t, accepted, () => {throw new Error("verification unavailable")});
  assert.equal((await onRequest({request:request(),env:environment})).status,503);
  assert.equal(calls.length,0);
});

test("a verified multilingual enquiry is delivered and a reused token is rejected", async t => {
  let used = false;
  const calls = mockFetch(t, accepted, () => {
    const result = used ? {success:false,"error-codes":["timeout-or-duplicate"]} : {success:true,hostname:"guildframe.com",action:"contact"};
    used = true; return Response.json(result);
  });
  const fields = {...details,message:"Здравейте! Разработваме настолна игра. Can you help us launch?"};
  assert.equal((await onRequest({request:request(fields),env:environment})).status,200);
  assert.equal((await onRequest({request:request(fields),env:environment})).status,422);
  assert.equal(calls.length,1);
});

test("method errors and native no-JavaScript responses are usable", async t => {
  mockFetch(t, accepted);
  const method = await onRequest({ request: new Request("https://guildframe.com/api/contact"), env: environment });
  assert.equal(method.status, 405);
  assert.equal(method.headers.get("Allow"), "POST");
  const response = await onRequest({ request: request(details, { headers: { Accept: "text/html" } }), env: environment });
  assert.equal(response.status, 200);
  assert.ok(response.headers.get("Content-Type").startsWith("text/html"));
  assert.ok((await response.text()).includes("Return to Guildframe"));
});

test("owner email includes normalized landing, form page, source and campaign evidence", async t => {
  const calls = mockFetch(t, accepted);
  const response = await onRequest({ request: request({
    ...details, source: "Guide enquiry", heard_about: "An AI assistant",
    page_url: "https://www.guildframe.com/buy/?email=should-not-leak@example.net#private-fragment",
    first_touch_path: "/guides/project-plan/?email=should-not-leak@example.net#private-fragment",
    first_touch_referrer_host: "WWW.ChatGPT.COM.", first_touch_utm_source: " ChatGPT ",
    first_touch_utm_medium: "referral", first_touch_utm_campaign: "orbit_launch", first_touch_utm_content: "rules_preview",
    first_touch_evidence: "external_referrer", first_touch_utm_term: "private-search-term", gclid: "private-click-id",
  }), env: environment });
  assert.equal(response.status, 200);
  assert.equal(calls.length, 1, "an enquiry only sends the owner email");
  const { text, html } = calls[0].body;
  for (const row of ["Submission page:\nhttps://www.guildframe.com/buy", "First page visited:\n/guides/project-plan", "Referrer host:\nchatgpt.com", "Campaign source:\nChatGPT", "Campaign medium:\nreferral", "Campaign name:\norbit_launch", "Campaign content:\nrules_preview", "Attribution evidence:\ncampaign_tags", "How they heard about Guildframe:\nAn AI assistant"]) {
    assert.ok(text.includes(row), row);
  }
  for (const value of ["should-not-leak@example.net", "private-fragment", "private-search-term", "private-click-id"]) {
    assert.ok(!text.includes(value), value);
    assert.ok(!html.includes(value), value);
  }
  assert.ok(text.includes("This enquiry does not grant marketing consent."));
});

test("unsafe attribution is omitted and a caller cannot manufacture evidence", async t => {
  const calls = mockFetch(t, accepted);
  const response = await onRequest({ request: request({
    ...details, page_url: "https://attacker.example/private-page?email=private", first_touch_path: "/private%40example.net",
    first_touch_referrer_host: "chatgpt.com/private-referrer?email=private", first_touch_utm_source: "private@example.net",
    first_touch_utm_medium: "https://private.example/medium", first_touch_utm_campaign: "<img src=x onerror=bad()>",
    first_touch_utm_content: "content?email=private", first_touch_evidence: "campaign_tags",
  }), env: environment });
  assert.equal(response.status, 200);
  const { text, html } = calls[0].body;
  assert.ok(text.includes("Attribution evidence:\ndirect_or_unknown"));
  for (const label of ["Submission page:", "First page visited:", "Referrer host:", "Campaign source:", "Campaign medium:", "Campaign name:", "Campaign content:"]) {
    assert.ok(!text.includes(label), label);
  }
  assert.doesNotMatch(text, /private|attacker|campaign_tags|onerror/i);
  assert.doesNotMatch(html, /private|attacker|campaign_tags|onerror/i);
});

test("internal or absent source signals stay unknown despite page labels or self reporting", async t => {
  const calls = mockFetch(t, accepted);
  for (const first_touch_referrer_host of [undefined, "www.guildframe.com", "127.0.0.1"]) {
    const response = await onRequest({ request: request({ ...details, first_touch_referrer_host, source: "ChatGPT guide", heard_about: "An AI assistant", page_url: "https://guildframe.com/buy?utm_source=chatgpt", first_touch_evidence: "external_referrer" }), env: environment });
    assert.equal(response.status, 200);
    const { text } = calls.at(-1).body;
    assert.ok(text.includes("Attribution evidence:\ndirect_or_unknown"));
    assert.ok(!text.includes("First page visited:"), "a missing landing path must not become the home page");
    assert.ok(!text.includes("Referrer host:"));
    assert.ok(!text.includes("Campaign source:"));
  }
  assert.equal(calls.length, 3);
});

test("a valid external referrer supplies evidence without a campaign claim", async t => {
  const calls = mockFetch(t, accepted);
  const response = await onRequest({ request: request({ ...details, first_touch_referrer_host: "WWW.Google.COM.", first_touch_evidence: "direct_or_unknown" }), env: environment });
  assert.equal(response.status, 200);
  assert.ok(calls[0].body.text.includes("Referrer host:\ngoogle.com"));
  assert.ok(calls[0].body.text.includes("Attribution evidence:\nexternal_referrer"));
});

test("attribution fields retain length and control character limits before verification", async t => {
  const calls = mockFetch(t, accepted);
  for (const fields of [{ first_touch_path: `/${"x".repeat(200)}` }, { first_touch_referrer_host: `${"x".repeat(201)}` }, { first_touch_utm_campaign: "x".repeat(101) }, { first_touch_evidence: "x".repeat(101) }, { first_touch_utm_source: "source\r\nBcc: injected" }, { first_touch_utm_content: "label\u0000private" }]) {
    const response = await onRequest({ request: request({ ...details, ...fields }), env: environment });
    assert.equal(response.status, 422);
  }
  assert.equal(calls.verifications.length, 0);
  assert.equal(calls.length, 0);
});

test("recover only a verified brief after failed or ambiguous mail delivery", async t => {
  const writes = [];
  const env = { ...environment, ENQUIRY_RECOVERY: { put: async (...args) => { writes.push(args); } } };
  const responses = [accepted, () => Response.json({success:false}), () => { throw new Error("timeout"); }];
  mockFetch(t, () => responses.shift()());
  const post = fields => onRequest({request: request(fields), env});
  const warning = t.mock.method(console, "warn", () => {});
  await post({...details, _gotcha: "filled"});
  await post({...details, email:"invalid"});
  await post({...details, "cf-turnstile-response": ""});
  assert.deepEqual(warning.mock.calls.map(call => call.arguments[1].reason), ["missing_fields", "missing_token"]);
  assert.ok(!JSON.stringify(warning.mock.calls).includes(details.email));
  assert.equal((await post(details)).status, 200);
  assert.equal(writes.length, 0);
  for (const status of [502,503]) {
    const response = await post({...details,first_touch_path:"/private"});
    assert.equal(response.status,status);
    const [key,body,options] = writes.at(-1);
    assert.equal(key,(await response.json()).requestId);
    assert.equal(options.expirationTtl,259200);
    assert.equal(JSON.parse(body).email,details.email);
    assert.equal(JSON.parse(body).message,details.message);
    assert.doesNotMatch(body,/test-browser-token|first_touch|private|gotcha/);
  }
  assert.equal(writes.length,2);
});

test("recovery failure preserves the delivery error without exposing details", async t => {
  mockFetch(t, () => Response.json({success:false}));
  const log = t.mock.method(console,"error", () => {});
  const env = {...environment, ENQUIRY_RECOVERY: {put: async () => {throw new Error(details.email);}}};
  const response = await onRequest({request:request(),env});
  assert.equal(response.status,502);
  assert.ok(log.mock.calls.some(call => call.arguments[0]==="contact_recovery_failed"));
  assert.ok(!JSON.stringify(log.mock.calls).includes(details.email));
});
