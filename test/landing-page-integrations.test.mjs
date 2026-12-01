import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("landing page lists the attributed integration providers below the FAQ", () => {
  const faqStart = page.indexOf('<section id="faq">');
  const integrationsStart = page.indexOf('<section id="integrations">');
  const footerStart = page.indexOf('<footer class="site">');

  assert.ok(faqStart >= 0);
  assert.ok(integrationsStart > faqStart);
  assert.ok(footerStart > integrationsStart);
  assert.match(page, /<h2>Data Integration &amp; Technology Providers<\/h2>/);
  assert.match(page, /Charts powered by <a href="https:\/\/www\.tradingview\.com\/">TradingView<\/a>/);
  assert.match(page, /<a href="https:\/\/upstox\.com\/">Upstox<\/a>/);
  assert.match(page, /<a href="https:\/\/fyers\.in\/">FYERS<\/a>/);
  assert.match(page, /<a href="https:\/\/www\.binance\.com\/">Binance<\/a>/);
});

test("non-FAQ Indian market copy covers NSE, BSE, and MCX", () => {
  const nonFaqPage = page.replace(/<section id="faq">[\s\S]*?<\/section>/, "");

  assert.match(nonFaqPage, /NSE\/BSE\/MCX equity/);
  assert.match(nonFaqPage, /NSE\/BSE\/MCX prices/);
});
