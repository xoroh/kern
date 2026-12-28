#!/usr/bin/env bun
/**
 * check-page-md — every docs page emits its .md (Phase 3 grammar gate).
 *
 * WHAT IT ASSERTS
 *
 * 1. EMISSION: every component family (web + mobile), every foundations
 *    page, and the theme reference page produces a non-empty .md through the
 *    SAME module the emitter uses
 *    (`scripts/lib/page-md.mjs` — one function, two callers, so the two can
 *    never disagree). A page the emitter drops fails here.
 * 2. FRESHNESS TRIPWIRE: each family .md embeds its own one-liner (and the
 *    theme .md embeds the nav leaf's hint). A stale emission (content edited,
 *    sentence — and a regenerated one carries the new one — so the tripwire
 *    catches drift without byte-comparing 200 files.
 * 3. GRAMMAR ORDER: each non-exempt family .md carries the expected h2
 *    sequence (`expectedHeadings(doc)`) in order. The machine surface follows
 *    the same grammar as the page, or it is a second opinion.
 * 4. VISIBLE AFFORDANCE: the Copy-as-Markdown button renders on component
 *    pages AND foundations pages, against a `data-copy-md-root` article,
 *    AND the same affordance links the page's canonical .md (View .md) for
 *    fetching rather than copying — mapped by the real helper, token-styled
 *    so both themes resolve it. An emission nobody can reach from the page
 *    is a dark surface.
 *
 * WHAT IT DOES NOT ASSERT: byte-freshness of public/md/ against a regen.
 * Those files are gitignored build output (see generate-page-md.mjs); the
 * census gate owns committed artefacts, and this gate owns the emission
 * contract instead.
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FOUNDATIONS, neighbours } from "../src/foundations/shell.tsx";
import { exemptionReason } from "../src/systems/grammar.ts";
import { NAV_SECTIONS } from "../src/systems/nav.ts";
import {
  expectedHeadings,
  foundationMarkdown,
  pageMarkdown,
  themeMarkdown,
} from "./lib/page-md.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const APP = join(HERE, "..");
const ROOT = join(APP, "..", "..");

let failures = 0;
const bad = (msg) => {
  failures++;
  console.error(`x    ${msg}`);
};

async function loadDocs(subdir) {
  const dir = join(APP, "src", "content", subdir);
  const docs = [];
  for (const file of readdirSync(dir)
    .filter((f) => f.endsWith(".ts"))
    .sort()) {
    const mod = await import(join(dir, file));
    for (const doc of Object.values(mod)) {
      if (doc && typeof doc === "object" && doc.slug && doc.name)
        docs.push(doc);
    }
  }
  return docs;
}

const { WEB_DEMOS } = await import(
  join(APP, "src", "demos", "web", "registry.tsx")
);
const { MOBILE_DEMOS } = await import(
  join(APP, "src", "demos", "mobile", "registry.tsx")
);
const registries = { web: WEB_DEMOS, mobile: MOBILE_DEMOS };

let emitted = 0;
for (const platform of ["web", "mobile"]) {
  for (const doc of await loadDocs(platform)) {
    const key = `${platform}/${doc.slug}`;
    const liveDemo = registries[platform][doc.parts[0]] !== undefined;
    let md;
    try {
      md = pageMarkdown(doc, platform, { liveDemo });
    } catch (err) {
      bad(`${key}: emission threw — ${err.message}`);
      continue;
    }
    if (!md.trim()) {
      bad(`${key}: emits an empty .md`);
      continue;
    }
    emitted++;
    if (!md.includes(doc.oneLiner)) {
      bad(`${key}: .md does not embed its one-liner — the freshness tripwire`);
    }
    if (exemptionReason(doc) !== null) continue;
    const want = expectedHeadings(doc);
    const got = md
      .split("\n")
      .filter((l) => l.startsWith("## "))
      .map((l) => l.slice(3).trim());
    if (got.join("\n") !== want.join("\n")) {
      bad(
        `${key}: .md headings [${got.join(" → ")}] are not the grammar [${want.join(" → ")}]`,
      );
    }
  }
}

let foundations = 0;
for (const page of FOUNDATIONS) {
  const md = foundationMarkdown(page, neighbours(page.slug));
  if (!md.trim()) {
    bad(`foundations/${page.slug}: emits an empty .md`);
    continue;
  }
  foundations++;
  if (!md.includes(page.oneLiner)) {
    bad(`foundations/${page.slug}: .md does not embed its one-liner`);
  }
}

// The theme reference page: title/one-liner from the nav leaf (the same
// source the emitter reads), catalog + counts from the token package. A
// docs page outside the families + FOUNDATIONS census with no .md is the
// omission this block exists to prevent.
let themed = 0;
{
  const themeLeaf = NAV_SECTIONS.flatMap((s) => s.leaves).find(
    (l) => l.href === "/foundations/m3/theme",
  );
  if (!themeLeaf) {
    bad(
      "no /foundations/m3/theme nav leaf — the theme page has no wayfinding source",
    );
  } else {
    const catalog = JSON.parse(
      readFileSync(
        join(ROOT, "packages/kern-tokens/src/themes/index.json"),
        "utf8",
      ),
    );
    const kernTheme = JSON.parse(
      readFileSync(
        join(ROOT, "packages/kern-tokens/src/themes/material-3.json"),
        "utf8",
      ),
    );
    const md = themeMarkdown(
      { title: themeLeaf.label, oneLiner: themeLeaf.hint },
      catalog,
      {
        roles: Object.keys(kernTheme.color.light).length,
        shapes: Object.keys(kernTheme.radius).length,
      },
    );
    if (!md.trim()) {
      bad("foundations/m3/theme: emits an empty .md");
    } else {
      themed++;
      if (!md.includes(themeLeaf.hint)) {
        bad(
          "foundations/m3/theme: .md does not embed the nav leaf hint — the freshness tripwire",
        );
      }
      for (const preset of catalog.themes) {
        if (!md.includes(preset.id) || !md.includes(preset.description)) {
          bad(
            `foundations/m3/theme: .md omits catalog preset "${preset.id}" — the index and the .md disagree`,
          );
        }
      }
    }
  }
}

// The visible affordance, pinned by source: the button plus the root it reads.
// The theme page renders the root through PageCard's `copyMd` prop rather
// than a literal attribute — same emitted DOM, one prop instead of two.
for (const [file, rel] of [
  ["component pages", "src/components/docs/component-page.tsx"],
  ["foundations pages", "src/foundations/shell.tsx"],
  ["theme reference page", "src/routes/foundations/m3/theme.tsx"],
]) {
  const text = readFileSync(join(APP, rel), "utf8");
  if (
    !text.includes("CopyMarkdownButton") &&
    !text.includes("HeaderSplitButton")
  ) {
    bad(
      `${file} (${rel}) do not render CopyMarkdownButton — the emission has no visible affordance`,
    );
  }
  if (!text.includes("data-copy-md-root") && !text.includes("copyMd")) {
    bad(
      `${file} (${rel}) carry no data-copy-md-root — the button has nothing to convert`,
    );
  }
}

// The View-.md link: the same affordance must offer the canonical .md for
// fetching, not just clipboard copy. Pinned functionally against the real
// helper (not a re-stated regex) plus a source pin that the anchor renders.
const { mdHrefForPathname } = await import(
  join(APP, "src", "components", "chrome", "copy-markdown-button.tsx")
);
for (const [pathname, platform, href] of [
  ["/components/m3/button", "web", "/md/web/button.md"],
  ["/components/m3/button", "mobile", "/md/mobile/button.md"],
  ["/components/m3/dialog", undefined, null],
  ["/components/web/button", undefined, null],
  ["/components/mobile/button", undefined, null],
  ["/foundations/m3/color", undefined, "/md/foundations/color.md"],
  ["/foundations/m3/theme", undefined, "/md/foundations/theme.md"],
]) {
  if (mdHrefForPathname(pathname, platform) !== href) {
    bad(
      `View-.md maps ${pathname}${platform ? ` + ${platform}` : ""} to ${mdHrefForPathname(pathname, platform)}, want ${href}`,
    );
  }
}
for (const pathname of [
  "/",
  "/docs/guides",
  "/components",
  "/foundations",
  "/theme-configurator",
  "/playground",
]) {
  if (mdHrefForPathname(pathname) !== null) {
    bad(
      `View-.md leaks onto ${pathname} — only .md-backed docs pages emit one`,
    );
  }
}
{
  const text = readFileSync(
    join(APP, "src/components/chrome/copy-markdown-button.tsx"),
    "utf8",
  );
  if (!text.includes("View .md")) {
    bad(
      "copy-markdown-button.tsx renders no View .md link — the emission is copy-only",
    );
  }
  if (/#([0-9a-fA-F]{3,8})\b/.test(text.replace(/md-sys-color-[a-z-]+/g, ""))) {
    bad(
      "copy-markdown-button.tsx hardcodes a hex color — the affordance must be token roles to hold in both themes",
    );
  }
}

console.log(
  `check-page-md: ${emitted} familie(s) + ${foundations} foundations page(s) + ${themed} theme page(s) emit well-formed .md`,
);

if (failures > 0) {
  console.error(`check-page-md: ${failures} failure(s)`);
  process.exit(1);
}
console.log(
  "check-page-md: ok — every docs page emits its .md (families in grammar order)",
);
