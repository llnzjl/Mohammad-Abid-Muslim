import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const pages = JSON.parse(await readFile("src/lib/i18n/routes.json", "utf8"));
const directions = { en: "ltr", ko: "ltr", ps: "rtl", fa: "rtl" };
const languages = Object.keys(directions);
const routes = languages.flatMap((locale) =>
  pages.map(({ route }) => ({
    locale,
    route,
    directory: [locale === "en" ? "" : locale, route].filter(Boolean).join("/"),
  })),
);
const resources = new Set();

for (const { locale, route, directory } of routes) {
  const html = await readFile(path.join(root, directory, "index.html"), "utf8");
  assert.match(
    html,
    /<h1[\s>]/,
    `${directory || "Home"} needs a primary heading`,
  );
  assert(
    html.includes(`<html lang="${locale}" dir="${directions[locale]}"`),
    `Incorrect document language or direction for ${directory || "Home"}`,
  );
  assert.match(
    html,
    /<title>[^<]*Mohammad Abid Muslim/,
    `${directory || "Home"} needs a branded title`,
  );
  const deployment = `${siteUrl ?? prefix}/`;
  const canonical = deployment + (directory ? directory + "/" : "");
  if (siteUrl) assert(
    html.includes(`rel="canonical" href="${canonical}"`),
    `Missing canonical URL ${canonical}`,
  );
  for (const language of siteUrl ? languages : []) {
    const alternate = [language === "en" ? "" : language, route]
      .filter(Boolean)
      .join("/");
    const url = deployment + (alternate ? alternate + "/" : "");
    assert(
      html.includes(`hrefLang="${language}" href="${url}"`),
      `Missing language alternate ${url}`,
    );
  }
  assert(
    html.includes('class="snowfall" aria-hidden="true"'),
    `Missing snowfall on ${canonical}`,
  );
  assert(
    html.includes('class="snow-capped"'),
    `Missing menu snow on ${canonical}`,
  );
  for (const match of html.matchAll(
    /(?:src|href)="(\/[^"?#]+)(?:[?#][^"]*)?"/g,
  )) {
    const url = match[1];
    assert(
      url === prefix || url.startsWith(prefix + "/"),
      `Missing base path on ${url}`,
    );
    resources.add(url);
  }
}

for (const resource of resources) {
  let file = path.join(root, decodeURIComponent(resource.slice(prefix.length)));
  const info = await stat(file).catch(() => null);
  assert(info, `Missing exported resource: ${resource}`);
  if (info.isDirectory()) file = path.join(file, "index.html");
  await stat(file);
}

const home = await readFile(path.join(root, "index.html"), "utf8");
assert(home.includes("abid-muslim.png"), "Home needs the supplied portrait");
assert(home.includes("Torkham Border"), "Home needs the work history");
assert(home.includes('id="documents"'), "Home needs the public Documents section");
assert(home.includes('href="/' + (prefix ? prefix.slice(1) + "/" : "") + '#documents"'),
  "The navigation needs a Documents link");
assert.equal([...home.matchAll(/class="certificate-wrap"/g)].length, 13,
  "Home needs all 13 document listings");
const documentPreviews = JSON.parse(await readFile("src/data/document-previews.json", "utf8"));
assert.equal(Object.keys(documentPreviews).length, 13, "Every document needs a full-page thumbnail");
for (const preview of Object.values(documentPreviews)) {
  assert(
    home.includes(`src="${prefix}/document-thumbnails/${preview.file}"`),
    `Missing document thumbnail ${preview.file}`,
  );
}
assert(home.includes("mailto:abid.muslim2021@gmail.com"), "Home needs the CV email");
const cv = await readFile(path.join(root, "cv", "index.html"), "utf8");
assert(cv.includes("Print / save PDF"), "CV needs its print action");
console.log(`Verified ${routes.length} routes and ${resources.size} local resources under ${prefix}/.`);
