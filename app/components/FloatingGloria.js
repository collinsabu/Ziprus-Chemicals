"use client";
import {usePathname} from "next/navigation";
import {isGuineaMarketPath} from "../lib/guineaMarket.mjs";
export default function FloatingGloria({children}){const path=usePathname();return (path==="/nairaland"||path==="/customer-registration"||isGuineaMarketPath(path))?null:children;}
