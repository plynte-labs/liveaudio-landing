import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import ts from "typescript";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

/**
 * Load a TypeScript module from src/ using TypeScript's transpiler so tests
 * evaluate exact exported strings (including interpolated release constants).
 */
function loadTsModule(relPath) {
  const absPath = resolve(ROOT, relPath);
  const source = readFileSync(absPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });

  const mod = { exports: {} };
  const localRequire = (specifier) => {
    if (specifier.startsWith(".")) {
      const target = resolve(dirname(absPath), specifier);
      if (existsSync(target) && target.endsWith(".json")) {
        return JSON.parse(readFileSync(target, "utf8"));
      }
      if (existsSync(`${target}.ts`)) {
        return loadTsModule(`${target}.ts`);
      }
      if (existsSync(`${target}.json`)) {
        return JSON.parse(readFileSync(`${target}.json`, "utf8"));
      }
    }
    return require(specifier);
  };

  new Function("exports", "require", "module", outputText)(
    mod.exports,
    localRequire,
    mod,
  );
  return mod.exports;
}

const readText = (relPath) => readFileSync(resolve(ROOT, relPath), "utf8");

test("every EN + ES page meta description is non-empty and <= 155 characters", () => {
  const routes = loadTsModule("src/i18n/routes.ts");
  const home = loadTsModule("src/i18n/pages/home.ts");
  const download = loadTsModule("src/i18n/pages/download.ts");
  const obsSetup = loadTsModule("src/i18n/pages/obs-setup.ts");
  const gettingStarted = loadTsModule("src/i18n/pages/getting-started.ts");
  const productTour = loadTsModule("src/i18n/pages/product-tour.ts");
  const faq = loadTsModule("src/i18n/pages/faq.ts");
  const vs = loadTsModule("src/i18n/pages/vs.ts");
  const docs = loadTsModule("src/i18n/pages/docs.ts");
  const bofu = loadTsModule("src/i18n/pages/bofu.ts");

  const entries = [];

  for (const lang of routes.LOCALES) {
    entries.push([`home (${lang})`, home.homeCopy(lang).meta.description]);
    entries.push([`download (${lang})`, download.downloadCopy(lang).description]);
    entries.push([`obs-setup (${lang})`, obsSetup.obsSetupCopy(lang).description]);
    entries.push([
      `getting-started (${lang})`,
      gettingStarted.gettingStartedCopy(lang).description,
    ]);
    entries.push([
      `product-tour (${lang})`,
      productTour.productTourCopy(lang).meta.description,
    ]);
    entries.push([`faq (${lang})`, faq.faqCopy(lang).description]);
    entries.push([`vs (${lang})`, vs.vsCopy(lang).description]);

    for (const section of docs.DOC_SECTIONS) {
      entries.push([
        `docs/${section} (${lang})`,
        docs.getDocSection(lang, section).metaDescription,
      ]);
    }

    for (const slug of routes.BOFU_ROUTES) {
      entries.push([
        `bofu/${slug} (${lang})`,
        bofu.bofuCopy(lang, slug).description,
      ]);
    }
  }

  for (const legalFile of [
    "src/pages/privacy.astro",
    "src/pages/es/privacy.astro",
    "src/pages/terms.astro",
    "src/pages/es/terms.astro",
  ]) {
    const src = readText(legalFile);
    const match = src.match(/description="([^"]+)"/);
    assert.ok(match, `Missing description attribute in ${legalFile}`);
    entries.push([legalFile, match[1]]);
  }

  for (const [label, desc] of entries) {
    assert.equal(typeof desc, "string", `${label} description must be string`);
    assert.ok(desc.trim().length > 0, `${label} description must be non-empty`);
    assert.ok(
      desc.length <= 155,
      `${label} meta description exceeds 155 chars (${desc.length}): ${desc}`,
    );
  }
});

test("all 10 BoFu route files exist and every BOFU_ROUTES slug has EN + ES copy", () => {
  const routes = loadTsModule("src/i18n/routes.ts");
  const bofu = loadTsModule("src/i18n/pages/bofu.ts");

  assert.equal(routes.BOFU_ROUTES.length, 5);

  for (const slug of routes.BOFU_ROUTES) {
    const enRoute = `src/pages/${slug}.astro`;
    const esRoute = `src/pages/es/${slug}.astro`;
    assert.ok(existsSync(resolve(ROOT, enRoute)), `Missing EN route: ${enRoute}`);
    assert.ok(existsSync(resolve(ROOT, esRoute)), `Missing ES route: ${esRoute}`);

    for (const lang of routes.LOCALES) {
      const copy = bofu.bofuCopy(lang, slug);
      assert.equal(copy.slug, slug);
      assert.ok(copy.title.length > 0 && copy.title.length <= 65, `${slug} (${lang}) title invalid`);
      assert.ok(copy.description.length > 0 && copy.description.length <= 155, `${slug} (${lang}) description invalid`);
      assert.ok(copy.h1.trim().length > 0, `${slug} (${lang}) missing h1`);
      assert.ok(copy.intro.trim().length > 0, `${slug} (${lang}) missing intro`);
      assert.equal(copy.steps.items.length, 3, `${slug} (${lang}) must have 3 steps`);
    }
  }
});

test("Header includes /vs/ and /faq/, and Footer links all 5 BOFU_ROUTES", () => {
  const routes = loadTsModule("src/i18n/routes.ts");
  const header = readText("src/components/Header.astro");
  const footer = readText("src/components/Footer.astro");

  assert.match(header, /seg:\s*"vs"/);
  assert.match(header, /seg:\s*"faq"/);

  for (const slug of routes.BOFU_ROUTES) {
    assert.ok(
      footer.includes(`seg: "${slug}"`),
      `Footer.astro missing BoFu route link for ${slug}`,
    );
  }
});

test("BofuLandingPage emits SoftwareApplication + BreadcrumbList (never FAQPage) and BoFu copy avoids prohibited overclaims", () => {
  const component = readText("src/components/BofuLandingPage.astro");
  assert.match(component, /softwareApplication\(/);
  assert.match(component, /breadcrumbList\(/);
  assert.equal(/faqPage\(/i.test(component), false, "BofuLandingPage must never emit FAQPage");

  const bofuRaw = readText("src/i18n/pages/bofu.ts");
  assert.equal(
    /\$0\.006|only offline Linux live captioner|internet (?:is )?(?:needed|required) only|internet solo (?:en|la)|well under a second|sub-second to about one second|portable standalone/i.test(
      bofuRaw,
    ),
    false,
    "bofu.ts contains prohibited overclaim or undated competitor pricing",
  );
});
