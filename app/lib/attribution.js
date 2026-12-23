// In-memory attribution only; no storage, network requests or cookies.
let attribution;
export function captureAttribution(){
 if(typeof window==="undefined")return;
 const params=new URLSearchParams(window.location.search);
 const clean=(v,n=200)=>String(v||"").trim().slice(0,n);
 const path=window.location.pathname;
 const campaignPage=path.replace(/\/$/,"")==="/nairaland";
 const taggedNairaland=params.get("ziprus_campaign_source")==="nairaland";
 const explicit=campaignPage||taggedNairaland?"nairaland":clean(params.get("utm_source"));
 const campaign=clean(params.get("utm_campaign"));
 const medium=clean(params.get("utm_medium"));
 let ref="";
 try{const url=new URL(document.referrer);if(url.origin!==window.location.origin&&url.hostname.replace(/^www\./,"")!==window.location.hostname.replace(/^www\./,""))ref=url.hostname;}catch{}
 const source=explicit||(campaignPage?"nairaland":attribution?.source||ref||"direct");
 if(attribution&&!explicit&&!campaignPage)return attribution;
 const same=attribution?.source===source;
 attribution={source,medium:medium||(same?attribution.medium:"")||(campaignPage?"forum":ref?"referral":""),campaign:campaign||(same?attribution.campaign:""),landingPage:taggedNairaland||campaignPage?"/nairaland":same?attribution.landingPage:clean(path,500)};
 return attribution;
}
