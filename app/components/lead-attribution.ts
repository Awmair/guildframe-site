import { safeCampaignValue, safePagePath, safeReferrerHost } from "./lead-attribution-values.mjs";
export { safeCampaignValue, safePagePath, safeReferrerHost } from "./lead-attribution-values.mjs";

export type LeadAttribution = {
  first_touch_path?: string;
  first_touch_referrer_host?: string;
  first_touch_utm_source?: string;
  first_touch_utm_medium?: string;
  first_touch_utm_campaign?: string;
  first_touch_utm_content?: string;
  first_touch_evidence: "campaign_tags" | "external_referrer" | "direct_or_unknown";
};

const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
let firstTouch: LeadAttribution | undefined;

// Android apps send android-app://<package>/ referrers. Only well-known packages map to a site host.
const androidAppHosts: Record<string, string> = {
  "com.google.android.googlequicksearchbox": "google.com",
  "com.google.android.gm": "mail.google.com",
  "com.google.android.apps.bard": "gemini.google.com",
  "com.openai.chatgpt": "chatgpt.com",
  "ai.perplexity.app.android": "perplexity.ai",
  "com.microsoft.copilot": "copilot.microsoft.com",
  "com.anthropic.claude": "claude.ai",
  "com.linkedin.android": "linkedin.com",
  "com.reddit.frontpage": "reddit.com",
  "com.facebook.katana": "facebook.com",
  "com.instagram.android": "instagram.com",
  "com.twitter.android": "x.com",
  "com.discord": "discord.com",
  "com.Slack": "slack.com",
};

// Return only the hostname of an external web or known-app referrer, never its path or query.
export function externalReferrerHost(value: unknown, ownHostname: string): string | undefined {
  if (typeof value !== "string" || !value) return undefined;
  try {
    const referrer = new URL(value);
    let host: string | undefined;
    if (referrer.protocol === "http:" || referrer.protocol === "https:") host = safeReferrerHost(referrer.hostname);
    else if (referrer.protocol === "android-app:") host = androidAppHosts[referrer.hostname] ?? androidAppHosts[referrer.host];
    if (!host) return undefined;
    const ownHost = safeReferrerHost(ownHostname);
    if (ownHost && (host === ownHost || host.endsWith(`.${ownHost}`) || ownHost.endsWith(`.${host}`))) return undefined;
    return host;
  } catch { return undefined; }
}

// Keep this visit's observed source in memory without a tracking identifier.
export function getLeadAttribution(): LeadAttribution | undefined {
  if (typeof window === "undefined") return undefined;
  if (firstTouch) return { ...firstTouch };
  const pathname = safePagePath(window.location.pathname);
  firstTouch = {
    ...(pathname ? { first_touch_path: pathname } : {}),
    first_touch_evidence: "direct_or_unknown",
  };
  const referrerHost = externalReferrerHost(document.referrer, window.location.hostname);
  if (referrerHost) {
    firstTouch.first_touch_referrer_host = referrerHost;
    firstTouch.first_touch_evidence = "external_referrer";
  }
  const params = new URLSearchParams(window.location.search);
  for (const key of campaignKeys) {
    const values = params.getAll(key);
    const value = values.length === 1 ? safeCampaignValue(values[0]) : undefined;
    if (value) {
      firstTouch[`first_touch_${key}`] = value;
      firstTouch.first_touch_evidence = "campaign_tags";
    }
  }
  return { ...firstTouch };
}

export function getObservedAiSource(attribution = getLeadAttribution()): string | undefined {
  const campaignSource = attribution?.first_touch_utm_source?.toLowerCase() ?? "";
  const referrerHost = attribution?.first_touch_referrer_host ?? "";
  const sources: [string, string[]][] = [
    ["chatgpt", ["chatgpt.com", "chat.openai.com"]],
    ["perplexity", ["perplexity.ai"]],
    ["copilot", ["copilot.microsoft.com"]],
    ["claude", ["claude.ai"]],
    ["gemini", ["gemini.google.com", "bard.google.com"]],
    ["you", ["you.com"]],
    ["phind", ["phind.com"]],
  ];
  return sources.find(([source, domains]) => campaignSource === source || domains.some(
    (domain) => campaignSource === domain || referrerHost === domain || referrerHost.endsWith(`.${domain}`),
  ))?.[0];
}

export const analyticsConsentStorageKey = "guildframe-analytics-consent";
export type AnalyticsConsent = "accepted" | "declined" | null;
let volatileConsent: AnalyticsConsent = null;

export function readAnalyticsConsent(): AnalyticsConsent {
  try {
    const stored = window.localStorage.getItem(analyticsConsentStorageKey);
    return stored === "accepted" || stored === "declined" ? stored : volatileConsent;
  } catch { return volatileConsent; }
}

export function writeAnalyticsConsent(choice: Exclude<AnalyticsConsent, null>) {
  volatileConsent = choice;
  try { window.localStorage.setItem(analyticsConsentStorageKey, choice); } catch { /* Keep the choice for this page when storage is blocked. */ }
  window.dispatchEvent(new Event("guildframe-analytics-consent-change"));
}

export function subscribeAnalyticsConsent(listener: () => void) {
  const changedInAnotherTab = (event: StorageEvent) => {
    if (event.key !== analyticsConsentStorageKey) return;
    volatileConsent = null;
    listener();
    if (event.newValue !== "accepted" && (window.gtag || window.clarity)) window.location.reload();
  };
  window.addEventListener("guildframe-analytics-consent-change", listener);
  window.addEventListener("storage", changedInAnotherTab);
  return () => {
    window.removeEventListener("guildframe-analytics-consent-change", listener);
    window.removeEventListener("storage", changedInAnotherTab);
  };
}

export function hasAnalyticsConsent(): boolean {
  return typeof window !== "undefined" && readAnalyticsConsent() === "accepted";
}

export type AnalyticsValue = string | number | boolean | undefined;
const recentEvents = new Map<string, number>();
const allowedUrlKeys = new Set(["link_url", "page_location", "page_referrer"]);

function safeAnalyticsValue(key: string, value: AnalyticsValue): string | number | boolean | undefined {
  if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (typeof value === "boolean") return value;
  if (typeof value !== "string") return undefined;
  const text = value.replace(/\s+/g, " ").trim();
  // Email-like, phone-like or query-bearing values could identify a person, so they never leave the page.
  if (!text || /@|%40/i.test(text) || /\d[\d ().-]{7,}\d/.test(text) || /\?/.test(text) || (/#/.test(text) && !allowedUrlKeys.has(key))) return undefined;
  if (/^[a-z][a-z0-9+.-]*:/i.test(text) && !allowedUrlKeys.has(key)) return undefined;
  return text.slice(0, allowedUrlKeys.has(key) ? 300 : 100);
}

/**
 * Send one consent-gated analytics event. Parameters are filtered to short, non-personal values and
 * merged with this visit's in-memory attribution. A repeated dedupeKey within the window is ignored.
 */
export function trackEvent(name: string, params: Record<string, AnalyticsValue> = {}, options: { dedupeKey?: string; dedupeMs?: number } = {}): boolean {
  if (typeof window === "undefined" || !/^[a-z][a-z0-9_]{0,39}$/.test(name) || !hasAnalyticsConsent()) return false;
  const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== "function") return false;
  if (options.dedupeKey) {
    const key = `${name}:${options.dedupeKey}`;
    const now = Date.now();
    const previous = recentEvents.get(key);
    if (previous !== undefined && now - previous < (options.dedupeMs ?? 1500)) return false;
    recentEvents.set(key, now);
  }
  const attribution = getLeadAttribution();
  const payload: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries({ ...attribution, ai_source: getObservedAiSource(attribution), ...params })) {
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(key)) continue;
    const safe = safeAnalyticsValue(key, value);
    if (safe !== undefined) payload[key] = safe;
  }
  try { gtag("event", name, payload); return true; } catch { return false; }
}
