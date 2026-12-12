"use client";
import {type FormEvent,useEffect,useRef,useState} from "react";
import Link from "next/link";
import {siteConfig} from "../site-config";
import {getLeadAttribution,getObservedAiSource,hasAnalyticsConsent,safePagePath} from "./lead-attribution";
import {ContactSecurity} from "./ContactSecurity";
import {BrandMark} from "./chrome/Brand";
import {brandToLaunch,launchReady} from "../packages";
const nativeFormspree = siteConfig.formEndpoint.startsWith("https://formspree.io/");
export function ProjectInquiryForm({source}:{source:string}) {
 const [status,setStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
 const [securityToken,setSecurityToken]=useState("");
 const [securityReset,setSecurityReset]=useState(0);
 const formRef = useRef<HTMLFormElement>(null);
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
 async function submitInquiry(event:FormEvent<HTMLFormElement>) {
  if(status==="sending"){event.preventDefault();return;}const form=event.currentTarget;const data=new FormData(form);const formPath=safePagePath(window.location.pathname);if(formPath)data.set("page_url",`${window.location.origin}${formPath}`);
  const attribution=getLeadAttribution();
  for(const [key,value] of Object.entries(attribution??{}))if(value)data.set(key,value);
  if(nativeFormspree){
   // Preserve added attribution in the browser's ordinary POST and security check.
   for(const [key,value] of data.entries()){
    if(typeof value!=="string")continue;
    const control=form.elements.namedItem(key);
    if(control instanceof HTMLInputElement&&control.type==="hidden")control.value=value;
    else if(!control){const hidden=document.createElement("input");hidden.type="hidden";hidden.name=key;hidden.value=value;form.append(hidden);}
   }
   return;
  }
  event.preventDefault();if(!securityToken)return;setStatus("sending");
  try {const response=await fetch(siteConfig.formEndpoint,{method:"POST",body:data,headers:{Accept:"application/json"}});if(!response.ok)throw new Error("Request failed");setStatus("sent");
   try {
    if(hasAnalyticsConsent())window.gtag?.("event","generate_lead",{lead_type:data.get("service_interest"),launch_timing:data.get("launch_timing"),game_category:data.get("game_category"),platform:data.get("platform"),form_location:window.location.pathname,self_reported_source:data.get("heard_about")||undefined,ai_source:getObservedAiSource(attribution),...attribution});
   } catch { /* Form success does not depend on analytics or storage. */ }
   form.reset();}catch{setStatus("error");}finally{setSecurityToken("");setSecurityReset(value=>value+1);}
 }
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
 {!nativeFormspree&&<><input type="hidden" name="cf-turnstile-response" value={securityToken}/><ContactSecurity onToken={setSecurityToken} resetKey={securityReset}/></>}
 <button className="w-btn w-btn--coral gf-form-wide" type="submit" disabled={status==="sending"||status==="sent"||(!nativeFormspree&&!securityToken)}>{status==="sending"?"Sending…":status==="sent"?"Request received":nativeFormspree?"Continue to send":"Send my project"}</button>
 <p className="gf-form-wide gf-form-status" role="status" aria-live="polite">{status==="sent"?"Thanks for sending your project. We will reply to your email.":status==="error"?<>Your request could not be sent. Please try again or <a href={`mailto:${siteConfig.contactEmail}`}>email {siteConfig.contactEmail}</a>.</>:<>{nativeFormspree&&<>Next, complete the security check to send your enquiry. </>}We use your details only to reply about this project. This does not subscribe you to marketing emails. <Link href="/privacy">Privacy notice</Link>.</>}</p>
 </form></div></section>;
}
