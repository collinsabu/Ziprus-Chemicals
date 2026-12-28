import test from "node:test";
import assert from "node:assert/strict";
import { isPageNavigation } from "../app/components/navigationIntent.mjs";

const base = "https://www.zipruschemicals.com/products";
const click = {button: 0};
function link(href, attributes = {}) {
  return {href, hasAttribute: name => name in attributes, getAttribute: name => attributes[name] ?? null};
}
test("ordinary internal page and query navigation gets feedback", () => {
  assert.equal(isPageNavigation(click, link("/industries"), base), true);
  assert.equal(isPageNavigation(click, link("/products?grade=white"), base), true);
  assert.equal(isPageNavigation(click, link("/#order-form"), base), true);
});
test("same page and anchor links do not get stuck loading", () => {
  assert.equal(isPageNavigation(click, link("#details"), base), false);
  assert.equal(isPageNavigation(click, link("/products"), base), false);
});
test("external links, downloads, disabled controls and alternate clicks are untouched", () => {
  for (const href of ["https://wa.me/2347055552429", "tel:+2347055552429", "mailto:info@zipruschemicals.com"]) {
    assert.equal(isPageNavigation(click, link(href), base), false);
  }
  assert.equal(isPageNavigation(click, link("/file.pdf", {download:""}), base), false);
  assert.equal(isPageNavigation(click, link("/policy", {target:"_blank"}), base), false);
  assert.equal(isPageNavigation(click, link("/about", {"aria-disabled":"true"}), base), false);
  for (const key of ["ctrlKey", "metaKey", "shiftKey", "altKey", "defaultPrevented"]) {
    assert.equal(isPageNavigation({...click,[key]:true}, link("/about"), base), false);
  }
  assert.equal(isPageNavigation({button:1}, link("/about"), base), false);
});
