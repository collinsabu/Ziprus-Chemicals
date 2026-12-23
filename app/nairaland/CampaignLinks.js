"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {products} from "../lib/products";
export default function CampaignLinks({product,hero=false}){
 const [query,setQuery]=useState("");
 useEffect(()=>{setQuery(window.location.search)},[]);
 const params=new URLSearchParams(query);
 const requested=params.get("product");
 const selected=product||products.find(p=>p.href.slice(1)===requested||p.name===requested)?.name||"";
 const out=new URLSearchParams();
 if(selected)out.set("product",selected);
 for(const [key,fallback] of [["utm_source","nairaland"],["utm_medium","forum"],["utm_campaign",""]]){
  const value=(params.get(key)||fallback).trim().slice(0,200);
  if(value)out.set(key,value);
 }
 const message="Hello Gloria, I found Ziprus Chemicals through Nairaland and would like information about "+(selected||"industrial minerals")+".";
 const wa="https://wa.me/2347055552429?text="+encodeURIComponent(message);
 return <div className={hero?"flex flex-wrap gap-3":"mt-3 flex flex-wrap gap-4 text-sm font-semibold text-base_two"}>
 <Link href={"/quote?"+out.toString()} className={hero?"rounded-lg bg-base_text px-5 py-3 font-semibold text-base_color":"hover:underline"}>{hero?"Request a quotation":"Request quotation →"}</Link>
 <a href={wa} className={hero?"rounded-lg border border-white/40 px-5 py-3 font-semibold text-white":"hover:underline"}>WhatsApp {hero?"our team":"→"}</a>
 </div>;
}
