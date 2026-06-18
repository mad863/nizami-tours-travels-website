const baseUrl = process.env.AUDIT_BASE_URL || "http://localhost:3000";
const expectedPhone = process.env.NEXT_PUBLIC_PHONE_NUMBER || "";
const expectedWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
const requiredTextPattern = /XXXXXXXX|example\.com|replace placeholders|customer review placeholder|Google Maps placeholder/i;

const unique = (items) => Array.from(new Set(items));
const decodeHtmlUrl = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'");
const toAbsolute = (value) => {
  try {
    return new URL(decodeHtmlUrl(value), baseUrl);
  } catch {
    return undefined;
  }
};

async function fetchText(url) {
  const response = await fetch(url);
  const text = await response.text();
  return { response, text };
}

function matches(html, regex) {
  return Array.from(html.matchAll(regex)).map((match) => match[1]);
}

function stripTags(text) {
  return text.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ");
}

const failures = [];
const warn = [];

const sitemap = await fetchText(`${baseUrl}/sitemap.xml`);
if (!sitemap.response.ok) failures.push(`sitemap.xml returned ${sitemap.response.status}`);

const robots = await fetchText(`${baseUrl}/robots.txt`);
if (!robots.response.ok) failures.push(`robots.txt returned ${robots.response.status}`);
if (!robots.text.includes("Sitemap:")) failures.push("robots.txt is missing Sitemap directive");

const sitemapUrls = unique(matches(sitemap.text, /<loc>(.*?)<\/loc>/g)).filter((url) => url.startsWith(baseUrl));
if (sitemapUrls.length < 20) failures.push(`Expected at least 20 local sitemap URLs, found ${sitemapUrls.length}`);

for (const pageUrl of sitemapUrls) {
  const { response, text } = await fetchText(pageUrl);
  if (!response.ok) {
    failures.push(`${pageUrl} returned ${response.status}`);
    continue;
  }

  const title = text.match(/<title>(.*?)<\/title>/i)?.[1];
  const description = text.match(/<meta name="description" content="(.*?)"/i)?.[1];
  const canonical = text.match(/<link rel="canonical" href="(.*?)"/i)?.[1];
  const jsonLdBlocks = matches(text, /<script type="application\/ld\+json">(.*?)<\/script>/gs);
  const visibleText = stripTags(text);
  const hrefs = matches(text, /<a[^>]+href="([^"]+)"/g);
  const imageSrcs = matches(text, /<(?:img|source)[^>]+src(?:set)?="([^"]+)"/g);

  if (!title) failures.push(`${pageUrl} is missing <title>`);
  if (!description) failures.push(`${pageUrl} is missing meta description`);
  if (!canonical) failures.push(`${pageUrl} is missing canonical URL`);
  if (requiredTextPattern.test(visibleText)) failures.push(`${pageUrl} contains public placeholder text`);
  if (jsonLdBlocks.length === 0) failures.push(`${pageUrl} is missing JSON-LD structured data`);

  for (const block of jsonLdBlocks) {
    try {
      JSON.parse(block.replace(/&quot;/g, "\""));
    } catch {
      failures.push(`${pageUrl} has invalid JSON-LD`);
    }
  }

  const whatsappLinks = hrefs.filter((href) => href.startsWith("https://wa.me/"));
  const callLinks = hrefs.filter((href) => href.startsWith("tel:"));
  if (expectedWhatsapp && whatsappLinks.length === 0) failures.push(`${pageUrl} has no WhatsApp CTA`);
  if (expectedPhone && callLinks.length === 0) failures.push(`${pageUrl} has no call CTA`);

  for (const href of hrefs) {
    if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("https://wa.me/")) continue;
    const target = toAbsolute(href);
    if (!target || target.origin !== new URL(baseUrl).origin) continue;
    const targetResponse = await fetch(target.href.split("#")[0]);
    if (!targetResponse.ok) failures.push(`${pageUrl} links to broken URL ${target.href} (${targetResponse.status})`);
  }

  for (const src of imageSrcs) {
    const firstSrc = src.split(",")[0]?.trim().split(" ")[0];
    const target = toAbsolute(firstSrc);
    if (!target || target.origin !== new URL(baseUrl).origin) continue;
    const imageResponse = await fetch(target.href);
    if (!imageResponse.ok) failures.push(`${pageUrl} references missing image ${target.href} (${imageResponse.status})`);
  }

  if (!expectedWhatsapp) warn.push("NEXT_PUBLIC_WHATSAPP_NUMBER is not set; WhatsApp CTAs fall back to the booking section.");
  if (!expectedPhone) warn.push("NEXT_PUBLIC_PHONE_NUMBER is not set; call CTAs fall back to the booking section.");
}

console.log(JSON.stringify({ checkedPages: sitemapUrls.length, warnings: unique(warn), failures }, null, 2));

if (failures.length > 0) {
  process.exitCode = 1;
}
