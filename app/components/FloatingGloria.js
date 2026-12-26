"use client";
import {usePathname} from "next/navigation";
export default function FloatingGloria({children}){const path=usePathname();return (path==="/nairaland"||path==="/customer-registration")?null:children;}
