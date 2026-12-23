"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import WebsiteSubmissionForm from "../components/WebsiteSubmissionForm";
import {products} from "../lib/products";
export function CampaignFocus(){
 const [grade,setGrade]=useState(null);
 useEffect(()=>{const requested=new URLSearchParams(window.location.search).get("product");setGrade(products.find(p=>p.href.slice(1)===requested||p.name===requested)||null)},[]);
 if(!grade)return null;
 return <section aria-label="Selected mineral" className="mx-auto max-w-7xl px-5 pt-10 md:px-10"><div className="rounded-2xl bg-emerald-50 p-6 md:flex md:items-center md:justify-between md:gap-6"><div><p className="text-xs font-semibold uppercase tracking-widest text-base_two">Your selected mineral</p><h2 className="mt-2 text-2xl font-bold">{grade.name}</h2><p className="mt-2 text-gray-700">{grade.description}</p><a className="mt-3 inline-block font-semibold text-base_two underline" onClick={()=>{const el=document.getElementById("grade-"+grade.href.slice(1));if(el?.closest("details"))el.closest("details").open=true;}} href={"#grade-"+grade.href.slice(1)}>Explore this grade</a></div><CampaignLinks product={grade.name}/></div></section>;
}
export default function CampaignLinks({product,hero=false}){
 const [query,setQuery]=useState("");
 useEffect(()=>{setQuery(window.location.search)},[]);
 const params=new URLSearchParams(query);
 const requested=params.get("product");
 const selected=product||products.find(p=>p.href.slice(1)===requested||p.name===requested)?.name||"";
 const out=new URLSearchParams();
 out.set("ziprus_campaign_source","nairaland");
 if(selected)out.set("product",selected);
 for(const [key,fallback] of [["utm_source","nairaland"],["utm_medium","forum"],["utm_campaign",""]]){
  const value=(key==="utm_source"?"nairaland":params.get(key)||fallback).trim().slice(0,200);
  if(value)out.set(key,value);
 }
 const message="Hello Gloria, I would like information about "+(selected||"industrial minerals")+" (website campaign: "+(out.get("utm_source")==="nairaland"?"Nairaland":"online enquiry")+").";
 const wa="https://wa.me/2347055552429?text="+encodeURIComponent(message);
 return <div className={hero?"grid w-full min-w-0 gap-2 grid-cols-2":"mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 text-sm font-semibold text-base_two"}>
 <a href="#quotation" onClick={()=>window.dispatchEvent(new CustomEvent("ziprus-select-mineral",{detail:selected}))} className={hero?"rounded-lg bg-base_text px-2 py-3 text-center text-sm font-semibold text-base_color hover:bg-emerald-300":"rounded-lg bg-emerald-50 px-3 py-3 text-center hover:bg-emerald-100"}>{hero?"Request a quote":"Request quotation →"}</a>
 <a href={wa} className={hero?"rounded-lg border border-emerald-200/70 px-2 py-3 text-center text-sm font-semibold text-white hover:bg-white/10":"rounded-lg border border-emerald-200 px-3 py-3 text-center hover:bg-emerald-50"}>WhatsApp {hero?"us":"→"}</a>
 </div>;
}

export function CampaignForm(){const [product,setProduct]=useState("");useEffect(()=>{const select=()=>{const p=new URLSearchParams(window.location.search).get("product");setProduct(products.find(x=>x.href.slice(1)===p||x.name===p)?.name||"")};select();const change=e=>setProduct(e.detail||"");window.addEventListener("ziprus-select-mineral",change);return()=>window.removeEventListener("ziprus-select-mineral",change)},[]);return <WebsiteSubmissionForm type="quotation" initialProduct={product} compact/>;}
