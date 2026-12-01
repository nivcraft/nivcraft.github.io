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
  assert.doesNotMatch(page, /<h3>Charting<\/h3>/);
  assert.match(page, /Charts powered by <a href="https:\/\/www\.tradingview\.com\/" target="_blank" rel="noopener noreferrer">TradingView<\/a>/);
  assert.match(page, /<a href="https:\/\/upstox\.com\/" target="_blank" rel="noopener noreferrer">Upstox<\/a>/);
  assert.match(page, /<a href="https:\/\/fyers\.in\/" target="_blank" rel="noopener noreferrer">FYERS<\/a>/);
  assert.match(page, /<a href="https:\/\/www\.binance\.com\/" target="_blank" rel="noopener noreferrer">Binance<\/a>/);
});

test("external links open safely in a new tab", () => {
  const externalLinks = [...page.matchAll(/<a\b(?=[^>]*\bhref="(?:https?:\/\/|mailto:))[^>]*>/g)];

  assert.ok(externalLinks.length > 0);
  for (const [link] of externalLinks) {
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
  }
});

test("non-FAQ Indian market copy covers NSE, BSE, and MCX", () => {
  const nonFaqPage = page.replace(/<section id="faq">[\s\S]*?<\/section>/, "");

  assert.match(nonFaqPage, /NSE\/BSE\/MCX equity/);
  assert.match(nonFaqPage, /NSE\/BSE\/MCX prices/);
});

test("crypto market copy identifies Binance as its source", () => {
  assert.match(page, /crypto markets work through Binance with no account at all/);
});
