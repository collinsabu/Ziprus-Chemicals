import test from "node:test";
import assert from "node:assert/strict";
import { GUINEA_FR_PATH, GUINEA_EN_PATH, GUINEA_LOCALES, GUINEA_PRODUCT_LABELS, isGuineaMarketPath, guineaQuoteMessage, guineaQuoteAttribution, guineaWhatsApp } from "../app/lib/guineaMarket.mjs";

test("Guinea country page defaults to French, English is separately addressable", () => {
  assert.deepEqual(GUINEA_LOCALES, { "fr-GN": GUINEA_FR_PATH, "en-GN": GUINEA_EN_PATH, "x-default": GUINEA_FR_PATH });
  assert.ok(isGuineaMarketPath(GUINEA_FR_PATH));
  assert.ok(isGuineaMarketPath(GUINEA_EN_PATH));
  assert.ok(!isGuineaMarketPath("/markets/ghana"));
  assert.ok(!isGuineaMarketPath("/quote"));
});

test("Guinea quote retains submitted product values and marks its country and language", () => {
  assert.equal(GUINEA_PRODUCT_LABELS["Animal Feed Grade Limestone"], "Calcaire pour alimentation animale");
  assert.equal(GUINEA_PRODUCT_LABELS["Calcium Carbonate"], "Carbonate de calcium (calcite)");
  assert.ok(guineaQuoteMessage("Need 30 tonnes", "fr").includes("Republic of Guinea (Guinea-Conakry) | Enquiry language: French\n\nNeed 30 tonnes"));
  assert.ok(guineaQuoteMessage("Need 30 tonnes", "en").includes("Enquiry language: English"));
  assert.equal(guineaQuoteMessage("x".repeat(12000), "fr").length, 10000);
});

test("first-touch attribution and existing campaign are preserved; fill missing Guinea campaign", () => {
  assert.deepEqual(guineaQuoteAttribution({source:"linkedin",medium:"social",campaign:"specific-test",landingPage:"/markets"}, "fr"), {source:"linkedin",medium:"social",campaign:"specific-test",landingPage:"/markets"});
  assert.deepEqual(guineaQuoteAttribution({source:"direct"}, "fr"), {source:"direct",landingPage:GUINEA_FR_PATH,campaign:"guinea-export"});
  assert.equal(guineaQuoteAttribution({}, "en").landingPage, GUINEA_EN_PATH);
});

test("WhatsApp links use the official business number and the appropriate enquiry language", () => {
  const fr = new URL(guineaWhatsApp("fr", "Animal Feed Grade Limestone"));
  assert.equal(fr.hostname, "wa.me");
  assert.equal(fr.pathname, "/2347055552429");
  assert.match(fr.searchParams.get("text"), /Bonjour.*Calcaire pour alimentation animale.*République de Guinée/);
  assert.match(new URL(guineaWhatsApp("en", "Calcium Carbonate")).searchParams.get("text"), /Hello.*Calcium Carbonate.*Republic of Guinea/);
});
