// Observe ordinary same-origin page navigations without changing browser/Next.js routing.
export function isPageNavigation(event, anchor, currentUrl) {
  if (!anchor || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      anchor.hasAttribute("download") || anchor.getAttribute("aria-disabled") === "true") return false;
  const target = anchor.getAttribute("target");
  if (target && target.toLowerCase() !== "_self") return false;
  try {
    const current = new URL(currentUrl);
    const destination = new URL(anchor.href, current);
    return (destination.protocol === "https:" || destination.protocol === "http:") &&
      destination.origin === current.origin &&
      (destination.pathname !== current.pathname || destination.search !== current.search);
  } catch { return false; }
}
