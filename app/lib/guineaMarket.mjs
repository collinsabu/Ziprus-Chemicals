export const GUINEA_FR_PATH = "/markets/guinea";
export const GUINEA_EN_PATH = "/markets/guinea/en";
export const GUINEA_LOCALES = { "fr-GN": GUINEA_FR_PATH, "en-GN": GUINEA_EN_PATH, "x-default": GUINEA_FR_PATH };
export const isGuineaMarketPath = path => path === GUINEA_FR_PATH || path === GUINEA_EN_PATH;
export const GUINEA_PRODUCT_EVENT = "ziprus-guinea-select-product";
export const GUINEA_PRODUCT_LABELS = {
  "Animal Feed Grade Limestone": "Calcaire pour alimentation animale",
  "Calcium Carbonate": "Carbonate de calcium (calcite)",
  "Superfine Calcium Carbonate": "Carbonate de calcium superfin",
  "Ultrafine Calcium Carbonate": "Carbonate de calcium ultrafin",
  "Coated Calcium Carbonate": "Carbonate de calcium traité",
  "Pure White Dolomite": "Dolomie blanc pur",
  "Off-White Dolomite": "Dolomie blanc cassé",
  "Glass Grade Limestone": "Calcaire pour verrerie",
  "Kaolin": "Kaolin",
  "Other": "Autre",
};
export function guineaQuoteMessage(message, locale) {
  const context = "Market: Republic of Guinea (Guinea-Conakry) | Enquiry language: " + (locale === "fr" ? "French" : "English");
  return [context, String(message || "").trim()].filter(Boolean).join("\n\n").slice(0, 10000);
}
export function guineaQuoteAttribution(attribution = {}, locale) {
  return {
    ...attribution,
    landingPage: attribution.landingPage || (locale === "fr" ? GUINEA_FR_PATH : GUINEA_EN_PATH),
    campaign: attribution.campaign || "guinea-export",
  };
}
export function guineaWhatsApp(locale, product) {
  const message = locale === "fr"
    ? "Bonjour Ziprus Chemicals, je souhaite obtenir des renseignements concernant " + (product ? "ce produit : " + (GUINEA_PRODUCT_LABELS[product] || product) : "vos minéraux industriels") + ", pour un approvisionnement en République de Guinée. Merci de me contacter."
    : "Hello Ziprus Chemicals, I would like information about " + (product || "your industrial minerals") + " for supply to the Republic of Guinea. Please contact me.";
  return "https://wa.me/2347055552429?text=" + encodeURIComponent(message);
}
