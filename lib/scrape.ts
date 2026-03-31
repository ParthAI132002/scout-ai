import * as cheerio from "cheerio";

function normalizeUrl(url: string): string {
  if (!/^https?:\/\//i.test(url)) {
    return `https://${url}`;
  }
  return url;
}

export async function scrapeWebsiteText(rawUrl?: string): Promise<string> {
  if (!rawUrl) return "";

  const url = normalizeUrl(rawUrl);

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn(`scrapeWebsiteText: website returned ${res.status}, continuing without scraped text.`);
      return "";
    }

    const html = await res.text();
    const $ = cheerio.load(html);

    $("script, style, noscript").remove();

    const title = $("title").text().trim();
    const headings = $("h1, h2, h3")
      .map((_, el) => $(el).text().trim())
      .get()
      .join("\n");

    const paragraphs = $("p")
      .map((_, el) => $(el).text().trim())
      .get()
      .join("\n");

    const text = [title, headings, paragraphs]
      .join("\n")
      .replace(/\n{2,}/g, "\n")
      .trim();

    return text.slice(0, 8000);
  } catch (error) {
    console.warn("scrapeWebsiteText: continuing without scraped text.", error);
    return "";
  }
}