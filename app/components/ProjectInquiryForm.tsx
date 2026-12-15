"use client";
import {type FormEvent,useCallback,useEffect,useRef,useState} from "react";
import Link from "next/link";
import {siteConfig} from "../site-config";
import {getLeadAttribution,safePagePath,trackEvent} from "./lead-attribution";
import {ContactSecurity,type SecurityState} from "./ContactSecurity";
import {BrandMark} from "./chrome/Brand";
import {brandToLaunch,launchReady} from "../packages";
const nativeFormspree = siteConfig.formEndpoint.startsWith("https://formspree.io/");
const requestTimeoutMs = 25000;
type Status = "idle"|"waiting"|"sending"|"sent"|"error";
type Failure = {message:string;reference?:string;mailto:string};
// Field names only; never values.
const trackedFields = new Set(["name","email","game_category","service_interest","message","platform","launch_timing","project_link","heard_about"]);
function formLocation(){return safePagePath(window.location.pathname);}
// A prefilled email keeps the visitor's details in their own mail app if the form cannot deliver.
function fallbackMailto(data:FormData){
 const field=(key:string)=>{const value=data.get(key);return typeof value==="string"?value.trim():"";};
 const lines=[["Name",field("name")],["Project",field("game_category")],["Service",field("service_interest")],["Project link",field("project_link")]].filter(([,value])=>value).map(([label,value])=>`${label}: ${value}`);
 const body=[...lines,"",field("message").slice(0,1200)].join("\n").trim();
 return `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent("Guildframe project enquiry")}&body=${encodeURIComponent(body)}`;
}
export function ProjectInquiryForm({source}:{source:string}) {
 const [status,setStatus]=useState<Status>("idle");
 const [failure,setFailure]=useState<Failure|null>(null);
 const [securityToken,setSecurityToken]=useState("");
 const [securityReset,setSecurityReset]=useState(0);
 const [securityActive,setSecurityActive]=useState(nativeFormspree);
 const [securityState,setSecurityState]=useState<SecurityState>("idle");
 const formRef = useRef<HTMLFormElement>(null);
 const statusRef = useRef<HTMLParagraphElement>(null);
 const started = useRef(false);
 const invalidFields = useRef(new Set<string>());
 const waiting = useRef(false);
 useEffect(() => {
  // The anchor still scrolls to the form without JavaScript. Only explicit choices set a service.
  let suggestedNote = "";
  const chooseService = (event: MouseEvent) => {
   if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !(event.target instanceof Element)) return;
   const link = event.target.closest<HTMLAnchorElement>('a[href="#start-project"][data-service-interest]');
   const fields = formRef.current?.elements;
   if (!link || !fields) return;
   const service = fields.namedItem("service_interest");
   const choice = link.dataset.serviceInterest;
   if (!(service instanceof HTMLSelectElement) || !choice || !Array.from(service.options).some(option => option.value === choice)) return;
   service.value = choice;
   const message = fields.namedItem("message");
   if (message instanceof HTMLTextAreaElement && (!message.value.trim() || message.value === suggestedNote)) {
    suggestedNote = link.dataset.projectNote || "";
    message.value = suggestedNote;
   }
  };
  const service = formRef.current?.elements.namedItem("service_interest");
  const clearSuggestion = () => {
   const message = formRef.current?.elements.namedItem("message");
   if (message instanceof HTMLTextAreaElement && suggestedNote && message.value === suggestedNote) message.value = "";
   suggestedNote = "";
  };
  document.addEventListener("click", chooseService);
  if (service instanceof HTMLSelectElement) service.addEventListener("change", clearSuggestion);
  return () => {
   document.removeEventListener("click", chooseService);
   if (service instanceof HTMLSelectElement) service.removeEventListener("change", clearSuggestion);
  };
 }, []);
 useEffect(() => {
  // Load the security check only when the form is close to view or in use.
  const form = formRef.current;
  if (nativeFormspree || !form) return;
  const activate = () => setSecurityActive(true);
  const events = ["focusin","pointerdown","touchstart","keydown"] as const;
  for (const name of events) form.addEventListener(name, activate, {once:true,passive:true});
  let observer: IntersectionObserver | undefined;
  if (typeof IntersectionObserver === "function") {
   observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { activate(); observer?.disconnect(); } }, {rootMargin:"800px 0px"});
   observer.observe(form);
  } else window.setTimeout(activate, 0);
  return () => { observer?.disconnect(); for (const name of events) form.removeEventListener(name, activate); };
 }, []);
 useEffect(() => {
  // Analytics for the form itself: first real edit and the fields that fail browser validation.
  const form = formRef.current;
  if (!form) return;
  let flush = 0;
  const startForm = (event: Event) => {
   if (started.current || !event.isTrusted) return;
   started.current = true;
   trackEvent("inquiry_start", {form_location: formLocation(), form_source: source});
  };
  const invalid = (event: Event) => {
   const name = (event.target as HTMLInputElement | null)?.name;
   if (name && trackedFields.has(name)) invalidFields.current.add(name);
   window.clearTimeout(flush);
   flush = window.setTimeout(() => {
    const fields = Array.from(invalidFields.current).sort().join(",");
    invalidFields.current.clear();
    if (fields) trackEvent("form_validation_error", {form_location: formLocation(), form_source: source, error_fields: fields}, {dedupeKey: fields, dedupeMs: 1000});
   }, 0);
  };
  form.addEventListener("input", startForm);
  form.addEventListener("change", startForm);
  form.addEventListener("invalid", invalid, true);
  return () => {
   window.clearTimeout(flush);
   form.removeEventListener("input", startForm);
   form.removeEventListener("change", startForm);
   form.removeEventListener("invalid", invalid, true);
  };
 }, [source]);
 const fail = useCallback((data:FormData, message:string, errorType:string, statusCode?:number, reference?:string) => {
  waiting.current=false;
  setFailure({message, reference, mailto: fallbackMailto(data)});
  setStatus("error");
  trackEvent("form_error", {form_location: formLocation(), form_source: source, error_type: errorType, status_code: statusCode});
  window.requestAnimationFrame(() => statusRef.current?.focus());
 }, [source]);
 const send = useCallback(async (form:HTMLFormElement, token:string) => {
  waiting.current=false;
  const data=new FormData(form);const formPath=formLocation();if(formPath)data.set("page_url",`${window.location.origin}${formPath}`);
  // Set the token directly: the hidden field may not have re-rendered yet.
  data.set("cf-turnstile-response",token);
  const attribution=getLeadAttribution();
  for(const [key,value] of Object.entries(attribution??{}))if(value)data.set(key,value);
  setStatus("sending");setFailure(null);
  trackEvent("inquiry_submit", {form_location: formPath, form_source: source});
  const controller=new AbortController();const timer=window.setTimeout(()=>controller.abort(),requestTimeoutMs);
  try {
   const response=await fetch(siteConfig.formEndpoint,{method:"POST",body:data,headers:{Accept:"application/json"},signal:controller.signal});
   let reply:{ok?:boolean;message?:unknown;requestId?:unknown}={};
   try {reply=await response.json();} catch { /* A proxy or outage page may not be JSON. */ }
   const reference=typeof reply?.requestId==="string"&&/^[a-zA-Z0-9-]{1,64}$/.test(reply.requestId)?reply.requestId:undefined;
   if(!response.ok || reply?.ok !== true){
    const serverMessage=typeof reply?.message==="string"&&reply.message.length<=300?reply.message:"";
    const message=serverMessage||(response.status>=500?"The form is not responding right now.":"Your enquiry could not be sent.");
    fail(data,message,/security check/i.test(serverMessage)?"security_check":response.status>=500?"server":"rejected",response.status,reference);
    return;
   }
   setStatus("sent");
   const text=(key:string)=>{const value=data.get(key);return typeof value==="string"?value:undefined;};
   trackEvent("generate_lead",{lead_type:text("service_interest"),launch_timing:text("launch_timing"),game_category:text("game_category"),platform:text("platform"),form_location:formPath,form_source:source,self_reported_source:text("heard_about")||undefined},{dedupeKey:reference??"lead",dedupeMs:10000});
   form.reset();started.current=false;
  } catch (error) {
   const timedOut=error instanceof DOMException&&error.name==="AbortError";
   fail(data,timedOut?"The form took too long to respond.":"Your connection dropped before the enquiry was sent.",timedOut?"timeout":"network");
  } finally {window.clearTimeout(timer);setSecurityToken("");setSecurityReset(value=>value+1);}
 }, [source, fail]);
 // A visitor who pressed send before the check finished is sent on as soon as it does.
 const onToken = useCallback((token:string) => {
  setSecurityToken(token);
  if (token && waiting.current && formRef.current) {
   if (formRef.current.reportValidity()) void send(formRef.current, token);
   else { waiting.current=false;setStatus("idle"); }
  }
 }, [send]);
 const onSecurityState = useCallback((state:SecurityState) => {
  setSecurityState(state);
  if (state === "error" && waiting.current && formRef.current) fail(new FormData(formRef.current), "The security check could not load.", "security_check");
 }, [fail]);
 function submitInquiry(event:FormEvent<HTMLFormElement>) {
  if(status==="sending"||status==="waiting"){event.preventDefault();return;}
  const form=event.currentTarget;
  if(nativeFormspree){
   const data=new FormData(form);const formPath=formLocation();if(formPath)data.set("page_url",`${window.location.origin}${formPath}`);
   for(const [key,value] of Object.entries(getLeadAttribution()??{}))if(value)data.set(key,value);
   // Preserve added attribution in the browser's ordinary POST and security check.
   for(const [key,value] of data.entries()){
    if(typeof value!=="string")continue;
    const control=form.elements.namedItem(key);
    if(control instanceof HTMLInputElement&&control.type==="hidden")control.value=value;
    else if(!control){const hidden=document.createElement("input");hidden.type="hidden";hidden.name=key;hidden.value=value;form.append(hidden);}
   }
   trackEvent("inquiry_submit",{form_location:formPath,form_source:source});
   return;
  }
  event.preventDefault();
  if(securityState==="error"){fail(new FormData(form),"The security check could not load.","security_check");return;}
  if(!securityToken){waiting.current=true;setSecurityActive(true);setFailure(null);setStatus("waiting");return;}
  void send(form,securityToken);
 }
 const securityPending=!nativeFormspree&&!securityToken&&securityState!=="error";
 const statusText=status==="sent"?<>Thanks for sending your project. We will reply by email. You can also <a href="https://cal.com/guildframe/30min" target="_blank" rel="noopener noreferrer">book a 30 minute call</a>.</>
  :status==="waiting"?"Finishing a quick security check. If a checkbox appears above, tick it. Your enquiry will send as soon as the check is done."
  :status==="sending"?"Sending your enquiry…"
  :status==="error"&&failure?<>{failure.message} Your details are still in the form. Press send to try again, or <a href={failure.mailto}>email your enquiry to {siteConfig.contactEmail}</a>.{failure.reference&&<> Reference: {failure.reference}.</>}</>
  :<>{nativeFormspree&&<>Next, complete the security check to send your enquiry. </>}{securityPending&&<>A quick automatic security check runs before your enquiry sends. </>}We use your details only to reply about this project. This does not subscribe you to marketing emails. <Link href="/privacy">Privacy notice</Link>.</>;
 return <section className={`w-contact${status==="sent"?" is-sent":""}`} id="start-project" aria-labelledby="contact-title"><div className="w-contact-inner"><div className="w-contact-copy"><h2 id="contact-title" data-reveal="lines"><span className="w-line"><span>Let’s plan</span></span><span className="w-line"><span><em>your launch</em></span></span></h2><p>A few lines about your project are enough. I’ll review your enquiry and reply with the next steps.</p><div className="w-contact-points"><span>No payment to request</span><span>No obligation to book</span></div><a className="w-contact-mail" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a><p className="w-small">{launchReady.name} starts at {launchReady.priceText}. {brandToLaunch.name} is {brandToLaunch.priceText}. I’ll confirm the scope and schedule before work starts.</p><BrandMark className="w-contact-mark"/></div>
 <form ref={formRef} action={siteConfig.formEndpoint} method="POST" onSubmit={submitInquiry} className="w-form" data-clarity-mask="true">
 <input type="hidden" name="source" value={source}/><input type="hidden" name="_subject" value="Guildframe: project enquiry"/>
 <label><span>Your name</span><input type="text" name="name" autoComplete="name" placeholder="Your name" maxLength={100} required /></label>
 <label><span>Your email</span><input type="email" name="email" autoComplete="email" placeholder="you@yourstudio.com" maxLength={254} required /></label>
 <label><span>What are you making?</span><select name="game_category" required defaultValue=""><option value="" disabled>Choose your project</option><optgroup label="Products"><option>Everyday product</option><option>Tech or gadget</option><option>Watch, fashion or design product</option></optgroup><optgroup label="Tabletop"><option>Board game</option><option>Card game or TCG</option><option>Tabletop RPG</option><option>Miniatures or terrain</option><option>Dice or accessories</option><option>Something else for the tabletop</option></optgroup><optgroup label="Books and more"><option>Book or comic</option><option>Another creative project</option></optgroup></select></label>
 <label><span>What do you need help with?</span><select name="service_interest" required defaultValue=""><option value="" disabled>Choose a service</option><option>{`${launchReady.name} package`}</option><option>{`${brandToLaunch.name} package`}</option><option>Full launch planning and support</option><option>Prelaunch marketing</option><option>Campaign copy and design</option><option>Creative concepts, scripts and launch assets</option><option>Paid advertising</option><option>Live campaign management</option><option>Post campaign support</option><option>Shopify planning and setup</option><option>Help deciding the scope</option></select></label>
 <label className="gf-form-wide"><span>About your project</span><textarea name="message" rows={4} maxLength={6000} placeholder="What have you made so far? Where could you use a hand?" required /></label>
 <details className="gf-form-wide w-form-extras">
  <summary>Add a project link, platform or timing (optional)</summary>
  <div>
   <label><span>Campaign or store platform</span><select name="platform" defaultValue="Not decided"><option>Kickstarter</option><option>Gamefound</option><option>Indiegogo</option><option>Shopify</option><option>Not decided</option><option>Another platform</option></select></label>
   <label><span>When do you plan to launch?</span><select name="launch_timing" defaultValue="Not decided"><option>Not decided</option><option>Already live</option><option>Within a month</option><option>In 1 to 3 months</option><option>In 3 to 6 months</option><option>Later than 6 months</option></select></label>
   <label className="gf-form-wide"><span>Artwork or project link <small>(optional)</small></span><input name="project_link" type="url" maxLength={2000} onInvalid={e=>{const details=e.currentTarget.closest("details");if(details)details.open=true;}} placeholder="https://your-project-or-shared-folder.com" /></label>
   <label className="gf-form-wide"><span>How did you hear about Guildframe? <small>(optional)</small></span><select name="heard_about" defaultValue=""><option value="">Choose if you remember</option><option>Google or another search engine</option><option>An AI assistant</option><option>A recommendation</option><option>A creator or tabletop community</option><option>Social media</option><option>Something else</option><option>I do not remember</option></select></label>
  </div>
 </details>
 <label className="project-inquiry-honeypot" aria-hidden="true">Leave this empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
 {!nativeFormspree&&<><input type="hidden" name="cf-turnstile-response" value={securityToken}/><ContactSecurity onToken={onToken} resetKey={securityReset} active={securityActive} onStateChange={onSecurityState}/></>}
 <button className="w-btn w-btn--coral gf-form-wide" type="submit" disabled={status==="sending"||status==="sent"} aria-busy={status==="waiting"||status==="sending"}>{status==="sending"?"Sending…":status==="waiting"?"Checking…":status==="sent"?"Request received":nativeFormspree?"Continue to send":"Send my project"}</button>
 <p ref={statusRef} tabIndex={-1} className="gf-form-wide gf-form-status" role="status" aria-live="polite">{statusText}</p>
 </form></div></section>;
}
