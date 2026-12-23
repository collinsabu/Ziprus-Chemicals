// In-memory only: no cookies or browser storage. Retained across client-side navigation.
let attribution;
export function captureAttribution(){
 if(typeof window==="undefined")return;
 const params=new URLSearchParams(window.location.search);
 const clean=(v,n=200)=>String(v||"").trim().slice(0,n);
 const source=clean(params.get("utm_source"));
 const medium=clean(params.get("utm_medium"))||(window.location.pathname==="/nairaland"?"forum":"");
 if(attribution&&!source)return attribution;
 // Preserve the original landing page when a campaign link carries the same source forward.
 if(attribution&&source===attribution.source&&clean(params.get("utm_campaign"))===attribution.campaign&&medium===attribution.medium)return attribution;
 let ref="";
 try{const url=new URL(document.referrer);if(url.origin!==window.location.origin&&url.hostname.replace(/^www\./,"")!==window.location.hostname.replace(/^www\./,""))ref=url.hostname;}catch{}
 attribution={source:source||(window.location.pathname==="/nairaland"?"nairaland":ref||"direct"),medium:medium||(ref?"referral":""),campaign:clean(params.get("utm_campaign")),landingPage:clean(window.location.pathname,500)};
 return attribution;
}
