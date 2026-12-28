"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { isPageNavigation } from "./navigationIntent.mjs";

export default function NavigationFeedback() {
  const pathname = usePathname();
  const search = useSearchParams()?.toString() || "";
  const [pending, setPending] = useState(false);
  const timeout = useRef(null);
  const clear = useCallback(() => {
    if (timeout.current !== null) window.clearTimeout(timeout.current);
    timeout.current = null;
    setPending(false);
  }, []);

  // The App Router's committed URL ends the feedback; route loading.jsx
  // continues to communicate any streaming content that is still pending.
  useEffect(clear, [pathname, search, clear]);

  useEffect(() => {
    function onClick(event) {
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!isPageNavigation(event, anchor, window.location.href)) return;
      if (timeout.current !== null) window.clearTimeout(timeout.current);
      setPending(true);
      // Cancelled or failed routes must not leave a permanent loading overlay.
      timeout.current = window.setTimeout(clear, 12000);
    }
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", clear);
    window.addEventListener("hashchange", clear);
    window.addEventListener("pagehide", clear);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", clear);
      window.removeEventListener("hashchange", clear);
      window.removeEventListener("pagehide", clear);
      if (timeout.current !== null) window.clearTimeout(timeout.current);
    };
  }, [clear]);

  return pending ? (
    <div className="ziprus-navigation-feedback" role="status" aria-live="polite">
      <div className="ziprus-navigation-bar" aria-hidden="true" />
      <span className="ziprus-navigation-label">Opening page…</span>
    </div>
  ) : null;
}
