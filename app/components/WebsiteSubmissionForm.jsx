"use client";
import {useEffect,useRef,useState} from "react";
import Script from "next/script";
import {trackEnquiry} from "../lib/analytics";
import {captureAttribution} from "../lib/attribution";
import { GUINEA_PRODUCT_LABELS, guineaQuoteMessage, guineaQuoteAttribution, guineaWhatsApp } from "../lib/guineaMarket.mjs";
const products=["Pure White Dolomite","Off-White Dolomite","Calcium Carbonate","Superfine Calcium Carbonate","Ultrafine Calcium Carbonate","Coated Calcium Carbonate","Animal Feed Grade Limestone","Glass Grade Limestone","Kaolin","Other"];
// Keep this public list aligned with Ziprus OS src/constants/industrySegments.js.
const industrySegments=[
  "Animal Feed",
  "Paint",
  "Glass",
  "Adhesive",
  "Plastics",
  "Tiles & Ceramics",
  "Cement",
  "Toothpaste & Oral Care",
  "Construction",
  "Agriculture",
  "Paper",
  "Pharmaceutical",
  "Rubber",
  "Detergent & Soap",
  "Chemical Manufacturing",
  "Other",
];
const siteKey=process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
export default function WebsiteSubmissionForm({type, dark=false, initialProduct="",compact=false, locale="en", market="", productSelectionKey=0}){
 const [ready,setReady]=useState(false),[token,setToken]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState(""),[reference,setReference]=useState("");
 const guinea=market==="guinea"&&type==="quotation", french=guinea&&locale==="fr";
 const tr=(en,fr)=>french?fr:en;
 const productSelect=useRef(null);
 useEffect(()=>{if(productSelect.current&&products.includes(initialProduct))productSelect.current.value=initialProduct;},[initialProduct,productSelectionKey]);
 const container=useRef(null),widget=useRef(null),attempt=useRef(null),lock=useRef(false);
 const commercial=["order","quotation"].includes(type),career=type==="career",registration=type==="registration";
 useEffect(()=>{
  if(!ready||!siteKey||!container.current||!window.turnstile||reference)return;
  widget.current=window.turnstile.render(container.current,{sitekey:siteKey,size:"flexible",...(french?{language:"fr"}:{}),...(registration?{action:"customer_registration"}:{}),callback:setToken,"expired-callback":()=>setToken(""),"error-callback":()=>{setToken("");setError(tr("Verification unavailable. Please retry.","La vérification est indisponible. Veuillez réessayer."));}});
  return ()=>{if(widget.current!=null)window.turnstile.remove(widget.current);widget.current=null;};
 },[ready,reference,registration,french]);
 const field="bg-white "+"w-full rounded-lg px-3 py-2 text-slate-900 shadow-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-green-700"+(registration||guinea?" min-h-11 min-w-0 max-w-full text-base sm:text-sm":"");
 async function submit(e){
  e.preventDefault();if(lock.current)return;setError("");
  if(!token){setError(tr("Please complete verification.","Veuillez effectuer la vérification."));return;}
  lock.current=true;setBusy(true);
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),25000);
  try{
   const form=new FormData(e.currentTarget),data=Object.fromEntries(form.entries());
   if(registration)data.privacyAccepted=data.privacy==="on";
   delete data.privacy;
   if(data.quantity) data.quantity=Number(data.quantity);else delete data.quantity;
   if(career){const file=form.get("cv");delete data.cv;if(!file||file.size>2097152||!file.size||file.type!=="application/pdf")throw Error("Please choose a PDF CV up to 2 MiB.");
    data.cvBase64=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(",")[1]);reader.onerror=()=>reject(Error("Unable to read CV."));reader.readAsDataURL(file);});}
   data.attribution=captureAttribution();
   if(guinea){data.message=guineaQuoteMessage(data.message,locale);data.attribution=guineaQuoteAttribution(data.attribution,locale);}
   const fingerprint=JSON.stringify(data);if(attempt.current?.fingerprint!==fingerprint)attempt.current={fingerprint,key:crypto.randomUUID()};
   const response=await fetch("https://os.zipruschemicals.com/api/public/website/"+type,{method:"POST",signal:controller.signal,credentials:"omit",headers:{"Content-Type":"application/json","Idempotency-Key":attempt.current.key},body:JSON.stringify({...data,turnstileToken:token})});
   const result=await response.json().catch(()=>null);if(!result)throw Error(tr("The server returned an unexpected response. Please retry.","La réponse du serveur est inattendue. Veuillez réessayer."));if(!response.ok||!result.success||!result.reference)throw Error(french?"Votre demande n’a pas pu être confirmée. Veuillez réessayer ou nous contacter sur WhatsApp.":result.message||"Unable to submit. Please try again.");
   setReference(result.reference);attempt.current=null;try{trackEnquiry(type);}catch{}
  }catch(err){setError(err.name==="AbortError"?tr("The request is taking longer than expected. Please retry without changing your details so we can avoid duplicate submissions.","La demande prend plus de temps que prévu. Réessayez sans modifier vos informations afin d’éviter les doublons."):french?"Votre demande n’a pas pu être confirmée. Veuillez réessayer ou nous contacter sur WhatsApp.":err.message||"Unable to submit. Please try again.");}
  finally{clearTimeout(timeout);setBusy(false);lock.current=false;setToken("");if(widget.current!=null){try{window.turnstile?.reset(widget.current);}catch{setError(tr("Please refresh the page if verification does not restart.","Veuillez actualiser la page si la vérification ne redémarre pas."));}}}
 }
 if(reference)return <div role="status" className="rounded-xl bg-green-50 p-5 text-green-900 shadow-sm"><h3 className="font-bold">{registration?"Thank you. Your registration has been received.":tr("Thank you. Your request has been received.","Merci. Votre demande a bien été reçue.")}</h3><p className="mt-2 break-all text-sm">{tr("Reference:","Référence :")} {reference}</p><p className="mt-2 text-sm">{registration?"Our team can review your details. You can return to your WhatsApp conversation.":type==="order"?"This is an order request, not a confirmed order.":tr("Our team will review your submission.","Notre équipe examinera votre demande.")}</p></div>;
 return <form onSubmit={submit} className={"mx-auto w-full max-w-2xl space-y-4 rounded-xl "+(compact?"p-0 shadow-none":"p-4 sm:p-6 shadow-lg")+"  "+(dark?"bg-base_two text-white":compact?"bg-transparent text-slate-900":"bg-white text-slate-900")}>
 <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={()=>setReady(true)} onError={()=>setError(tr("Verification could not load.","La vérification n’a pas pu se charger."))}/>
 <fieldset disabled={busy} className="space-y-4">
 <div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm">{registration?"First and last name *":tr("Full name *","Nom et prénom *")}<input className={field} name="fullName" autoComplete="name" required maxLength={200} placeholder={registration?"Your full name":undefined}/></label>{!career&&<label className="block text-sm">{registration?"Company name":tr("Company","Entreprise")} {commercial||registration?"*":""}<input className={field} name="companyName" autoComplete="organization" required={commercial||registration} maxLength={200}/></label>}
 {registration?<><label className="block text-sm">{registration?"WhatsApp number *":tr("Phone *","Téléphone / WhatsApp *")}<input className={field} name="phone" type="tel" autoComplete="tel" required maxLength={50} placeholder={registration?"+234 801 234 5678":guinea?"+224 ...":undefined}/></label><label className="block text-sm">{tr("Email","E-mail")} {registration?"(optional)":type==="callback"?"":"*"}<input className={field} name="email" type="email" autoComplete="email" required={type!=="callback"&&!registration} maxLength={254}/></label></>:<><label className="block text-sm">{tr("Email","E-mail")} {registration?"(optional)":type==="callback"?"":"*"}<input className={field} name="email" type="email" autoComplete="email" required={type!=="callback"&&!registration} maxLength={254}/></label><label className="block text-sm">{registration?"WhatsApp number *":tr("Phone *","Téléphone / WhatsApp *")}<input className={field} name="phone" type="tel" autoComplete="tel" required maxLength={50} placeholder={registration?"+234 801 234 5678":guinea?"+224 ...":undefined}/></label></>}</div>
 {registration&&<>
 <label className="block text-sm">Industry *<select name="industrySegment" className={field} required defaultValue=""><option value="">Select your industry</option>{industrySegments.map(industry=><option key={industry}>{industry}</option>)}</select></label>
 <div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm">Country *<input className={field} name="country" autoComplete="country-name" defaultValue="Nigeria" required maxLength={100}/></label><label className="block text-sm">State / region *<input className={field} name="state" autoComplete="address-level1" placeholder="e.g. Lagos" required maxLength={100}/></label></div>
 </>}
 {(commercial||type==="callback"||registration)&&<label className="block text-sm">{registration?"Product of interest (optional)":tr("Product","Produit")} {commercial?"*":""}<select ref={productSelect} className={field} name="product" defaultValue={products.includes(initialProduct)?initialProduct:""} required={commercial}><option value="">{tr("Select product","Sélectionner un produit")}</option>{products.map(p=><option key={p} value={p}>{french?GUINEA_PRODUCT_LABELS[p]||p:p}</option>)}</select></label>}
 {commercial&&<div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm">{tr("Estimated quantity (tonnes)","Quantité estimée (tonnes)")} {type==="order"?"*":tr("(optional)","(facultatif)")}<input className={field} name="quantity" type="number" min="0.001" max="1000000" step="any" required={type==="order"}/></label><label className="block text-sm">{tr("Delivery location *","Lieu de livraison *")}<input className={field} name="deliveryLocation" required maxLength={500} defaultValue={guinea?tr("Conakry, Guinea","Conakry, Guinée"):undefined}/></label></div>}
 {career&&<><label className="block text-sm">Position *<input className={field} name="position" required maxLength={200}/></label><label className="block text-sm">CV (PDF, up to 2 MiB) *<input className={field} name="cv" type="file" accept="application/pdf,.pdf" required/></label></>}
 {!registration&&<label className="block text-sm">{career?"Cover letter":tr("Message / requirements","Message / spécifications")} {type==="contact"?"*":""}<textarea className={field} name="message" rows={3} maxLength={guinea?9800:10000} placeholder={guinea?tr("Required grade, specifications, intended use, documents…","Qualité, granulométrie, utilisation prévue, analyses souhaitées…"):undefined} required={type==="contact"}/></label>}
 <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off"/></div>
 <label className="flex items-start gap-2 text-xs"><input name="privacy" type="checkbox" required/><span>{tr("I have read the","J’ai lu la")} <a href="/policy" target="_blank" rel="noopener noreferrer" className="underline">{tr("privacy policy","politique de confidentialité (EN)")}</a> {registration?"and agree that Ziprus Chemicals may use my details to manage customer enquiries.":tr("and agree to the processing of my submission.","et j’accepte le traitement de ma demande.")}</span></label>
 </fieldset>
 <div ref={container} className="max-w-full overflow-hidden"/>
 {!siteKey&&<p role="status" className="rounded-lg bg-amber-50 p-3 text-sm text-slate-800">{tr("Online verification is unavailable on this website version. Please","La vérification en ligne est indisponible. Veuillez")} <a className="font-semibold underline" href={guinea?guineaWhatsApp(locale):"https://wa.me/2347055552429"}>{tr("contact our team on WhatsApp","contacter notre équipe sur WhatsApp")}</a> {tr("for assistance.","pour obtenir de l’aide.")}</p>}
 {error&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
 <button type="submit" disabled={busy||!token||!siteKey} className="w-full rounded-lg bg-base_two px-5 py-3 font-semibold text-white shadow-sm hover:bg-lime-950 disabled:opacity-50">{busy?tr("Submitting…","Envoi en cours…"):french?"Envoyer la demande de devis":({contact:"Send enquiry",order:"Request order",quotation:"Request quotation",callback:"Request callback",career:"Submit application", registration:"Submit registration"})[type]}</button>
 </form>;
}
