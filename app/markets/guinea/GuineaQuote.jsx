"use client";

import { useEffect, useState } from "react";
import WebsiteSubmissionForm from "../../components/WebsiteSubmissionForm";
import { GUINEA_PRODUCT_EVENT, GUINEA_PRODUCT_LABELS } from "../../lib/guineaMarket.mjs";

export function GuineaQuoteLink({ product, children, className }) {
  return <a href="#quotation" className={className} onClick={() => window.dispatchEvent(new CustomEvent(GUINEA_PRODUCT_EVENT, { detail: product }))}>{children}</a>;
}

export function GuineaQuoteForm({ locale }) {
  const [selection, setSelection] = useState({ product: "", revision: 0 });
  useEffect(() => {
    const select = product => {
      if (Object.hasOwn(GUINEA_PRODUCT_LABELS, product)) {
        setSelection(previous => ({ product, revision: previous.revision + 1 }));
      }
    };
    select(new URLSearchParams(window.location.search).get("product") || "");
    const event = e => select(e.detail);
    window.addEventListener(GUINEA_PRODUCT_EVENT, event);
    return () => window.removeEventListener(GUINEA_PRODUCT_EVENT, event);
  }, []);
  return <WebsiteSubmissionForm type="quotation" compact locale={locale} market="guinea" initialProduct={selection.product} productSelectionKey={selection.revision} />;
}
