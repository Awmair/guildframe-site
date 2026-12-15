"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { siteConfig } from "../site-config";
import { type AnalyticsConsent, getLeadAttribution, getObservedAiSource, readAnalyticsConsent, safeCampaignValue, safePagePath, subscribeAnalyticsConsent, trackEvent, writeAnalyticsConsent } from "./lead-attribution";
import "../analytics-consent.css";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

const ctaSelector = "[data-analytics-event], a[href^='mailto:'], a[href*='#start-project'], a[href*='cal.com/'], a[href='/buy'], .article-next-links a.w-btn, .article-callout--service a, a[download]";
const calculatorSelector = ".funding-calculator, [aria-labelledby='fee-calculator']";

// One event name per kind of contact step, so GA4 funnels do not need to merge aliases.
function classifyCta(target: HTMLElement): { event: string; type: string } {
  const href = target instanceof HTMLAnchorElement ? target.getAttribute("href") ?? "" : "";
  const explicit = target.dataset.analyticsEvent;
  if (href.startsWith("mailto:") || explicit === "email_click") return { event: "email_click", type: "email" };
  if (/(^|\/\/)(www\.)?cal\.com\//.test(href) || explicit === "call_booking_click") return { event: "call_booking_click", type: "booking" };
  if (target.hasAttribute("download")) return { event: explicit ?? "guide_download", type: "download" };
  if (target.dataset.projectNote && target.dataset.analyticsLabel === "Get a launch quote") return { event: "quote_click", type: "quote" };
  if (target.dataset.serviceInterest || explicit === "service_interest") return { event: explicit ?? "service_interest", type: "service" };
  if (href.includes("#start-project")) return { event: explicit ?? "quote_click", type: "quote" };
  return { event: explicit ?? "cta_click", type: "other" };
}

function calculatorName(element: Element) {
  if (element.id === "advertising-calculator" || element.classList.contains("launch-economics")) return "launch_economics";
  if (element.getAttribute("aria-labelledby") === "fee-calculator") return "kickstarter_fee";
  return "funding";
}

function clearAnalyticsCookies() {
  const names = document.cookie.split(";").map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => /^(_ga(?:_|$)|_gid$|_gat(?:_|$)|_clck$|_clsk$)/.test(name));
  const hostname = window.location.hostname;
  const domains = new Set([hostname, `.${hostname}`]);
  if (hostname.endsWith(".guildframe.com")) domains.add(".guildframe.com");
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}; SameSite=Lax`;
  }
}

export function Analytics() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribeAnalyticsConsent, readAnalyticsConsent, () => null);
  const [choicesOpen, setChoicesOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const measuredAiSources = useRef(new Set<string>());
  const previousPage = useRef<string | undefined>(undefined);
  const measurementId = siteConfig.analyticsId;
  const clarityProjectId = siteConfig.clarityProjectId;
  const accepted = consent === "accepted";

  useEffect(() => {
    getLeadAttribution();
    const openChoices = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLElement>("[data-analytics-preferences]");
      if (!link) return;
      event.preventDefault();
      previousFocus.current = link;
      setChoicesOpen(true);
      window.requestAnimationFrame(() => titleRef.current?.focus());
    };
    document.addEventListener("click", openChoices);
    return () => document.removeEventListener("click", openChoices);
  }, []);

  useEffect(() => {
    if (!accepted || !ready || !measurementId || !window.gtag) return;
    const location = new URL(`${window.location.origin}${pathname}`);
    const params = new URLSearchParams(window.location.search);
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
      const value = safeCampaignValue(params.get(key));
      if (value) location.searchParams.set(key, value);
    }
    const attribution = getLeadAttribution();
    // The first view reports the external site only (no path or query); later views report the previous page here.
    const referrer = previousPage.current ?? (attribution?.first_touch_referrer_host ? `https://${attribution.first_touch_referrer_host}/` : "");
    const currentPath = safePagePath(pathname);
    if (previousPage.current === `${window.location.origin}${currentPath}`) return;
    window.gtag("event", "page_view", {
      page_path: pathname,
      page_location: location.toString(),
      page_referrer: referrer,
      page_title: document.title,
    });
    previousPage.current = currentPath ? `${window.location.origin}${currentPath}` : undefined;
    const aiSource = getObservedAiSource(attribution);
    if (aiSource && !measuredAiSources.current.has(aiSource)) {
      measuredAiSources.current.add(aiSource);
      trackEvent("ai_referral_visit", { ai_source: aiSource });
    }
  }, [accepted, ready, measurementId, pathname]);

  useEffect(() => {
    if (!accepted || !ready || !measurementId) return;
    const trackClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>(ctaSelector);
      if (!target) return;
      const { event: name, type } = classifyCta(target);
      const isLink = target instanceof HTMLAnchorElement && /^https?:$/.test(target.protocol);
      const location = target.dataset.analyticsLocation ?? pathname;
      const label = type === "email" ? "Email Guildframe" : target.dataset.analyticsLabel ?? target.textContent ?? "";
      trackEvent(name, {
        cta_type: type,
        cta_label: label,
        cta_location: location,
        service_interest: target.dataset.serviceInterest,
        link_url: isLink ? `${target.origin}${target.pathname}${target.hash}` : undefined,
      }, { dedupeKey: `${type}|${location}|${label}` });
    };
    const usedCalculators = new Set<string>();
    const trackCalculator = (event: Event) => {
      if (!(event.target instanceof Element) || !event.isTrusted) return;
      const calculator = event.target.closest(calculatorSelector);
      if (!calculator) return;
      const name = calculatorName(calculator);
      if (usedCalculators.has(name)) return;
      usedCalculators.add(name);
      // Only that a calculator was used is sent; entered figures stay on the page.
      trackEvent("calculator_use", { calculator: name, cta_location: pathname });
    };
    document.addEventListener("click", trackClick);
    document.addEventListener("change", trackCalculator);
    document.addEventListener("input", trackCalculator);
    return () => {
      document.removeEventListener("click", trackClick);
      document.removeEventListener("change", trackCalculator);
      document.removeEventListener("input", trackCalculator);
    };
  }, [accepted, ready, measurementId, pathname]);

  function chooseConsent(choice: Exclude<AnalyticsConsent, null>) {
    writeAnalyticsConsent(choice);
    setChoicesOpen(false);
    previousFocus.current?.focus();
    if (choice === "declined") {
      window.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      window.clarity?.("consentv2", { analytics_Storage: "denied", ad_Storage: "denied" });
      clearAnalyticsCookies();
      // Reload to remove any scripts loaded before the visitor withdrew consent.
      if (accepted) window.location.reload();
    }
  }

  return <>
    {accepted && measurementId ? <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="guildframe-google-analytics" strategy="afterInteractive" onReady={() => setReady(true)}>
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config','${measurementId}',{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:window.location.origin+window.location.pathname,page_referrer:''});`}
      </Script>
    </> : null}
    {accepted && clarityProjectId ? <Script id="guildframe-microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};c[a]('consentv2',{analytics_Storage:'granted',ad_Storage:'denied'});t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityProjectId}");`}
    </Script> : null}
    {consent === null || choicesOpen ? <section data-nosnippet="" className="analytics-consent" aria-labelledby="analytics-consent-title" aria-describedby="analytics-consent-description">
      <p id="analytics-consent-title" className="gf-sr-only" tabIndex={-1} ref={titleRef}>Your analytics choice</p>
      <p id="analytics-consent-description">Allow analytics cookies? <Link href="/privacy#analytics">Privacy</Link></p>
      <div className="analytics-consent-actions"><button type="button" onClick={() => chooseConsent("accepted")}>Allow</button><button type="button" onClick={() => chooseConsent("declined")}>No thanks</button></div>
    </section> : null}
  </>;
}
