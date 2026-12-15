"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "../site-config";

type Turnstile = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
  reset: (id: string) => void;
};
declare global { interface Window { turnstile?: Turnstile } }

export type SecurityState = "idle" | "loading" | "ready" | "verified" | "error";

const turnstileSrc = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const loadTimeoutMs = 15000;
let loading: Promise<void> | null = null;

// Load the Turnstile script once, on demand. A failed or stalled load can be retried.
function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    let timer = 0;
    const fail = () => {
      window.clearTimeout(timer);
      script.remove();
      loading = null;
      reject(new Error("Security check unavailable"));
    };
    timer = window.setTimeout(() => { if (window.turnstile) resolve(); else fail(); }, loadTimeoutMs);
    script.src = turnstileSrc;
    script.async = true;
    script.onload = () => { window.clearTimeout(timer); if (window.turnstile) resolve(); else fail(); };
    script.onerror = fail;
    document.head.append(script);
  });
  return loading;
}

export function ContactSecurity({ onToken, resetKey, active, onStateChange }: {
  onToken: (token: string) => void;
  resetKey: number;
  /** Load the widget only once the visitor is near or using the form. */
  active: boolean;
  onStateChange?: (state: SecurityState) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [phase, setState] = useState<Exclude<SecurityState, "idle">>("loading");
  const [attempt, setAttempt] = useState(0);
  const state: SecurityState = active ? phase : "idle";

  useEffect(() => { onStateChange?.(state); }, [state, onStateChange]);

  const removeWidget = useCallback(() => {
    if (widget.current !== null) {
      try { window.turnstile?.remove(widget.current); } catch { /* Already removed. */ }
    }
    widget.current = null;
  }, []);

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    loadTurnstile().then(() => {
      if (cancelled || !container.current || !window.turnstile || widget.current !== null) return;
      try {
        widget.current = window.turnstile.render(container.current, {
          sitekey: "0x4AAAAAAFx7Uk46KzPpGk9j",
          action: "contact",
          theme: "light",
          size: window.matchMedia("(max-width: 400px)").matches ? "compact" : "flexible",
          "response-field": false,
          callback: (token: string) => { onToken(token); setState("verified"); },
          "expired-callback": () => { onToken(""); setState("ready"); },
          "timeout-callback": () => { onToken(""); setState("ready"); },
          "error-callback": () => { onToken(""); setState("error"); },
        });
        setState(current => current === "verified" ? current : "ready");
      } catch {
        setState("error");
      }
    }, () => { if (!cancelled) setState("error"); });
    return () => { cancelled = true; removeWidget(); };
  }, [active, attempt, onToken, removeWidget]);

  useEffect(() => {
    if (!resetKey || widget.current === null) return;
    // The parent clears its token on reset; the widget issues a fresh one through its callback.
    try { window.turnstile?.reset(widget.current); } catch { /* A broken widget reports through error-callback. */ }
  }, [resetKey]);

  const retry = () => {
    onToken("");
    removeWidget();
    setState("loading");
    setAttempt(value => value + 1);
  };

  return <div className="gf-form-wide">
    <div ref={container} role="group" aria-label="Security check" />
    {state === "error" && <p role="alert">The security check could not load. Your details are still in the form. <button type="button" onClick={retry} style={{ font: "inherit", color: "inherit", background: "none", border: 0, padding: 0, textDecoration: "underline", cursor: "pointer" }}>Try the check again</button> or email <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p>}
    <noscript><p>Please enable JavaScript for the security check, or email <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p></noscript>
  </div>;
}
