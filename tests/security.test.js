import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { pages } from "../src/data/routes.js";
import { aboutLinks, aboutNavLinks, companyNavLinks, partnershipLinks, products } from "../src/data/navigation.js";
import { homepageSolutions, slides } from "../src/data/home.js";
import { solutionCards } from "../src/data/solutions.js";

test("configured navigation destinations use expected URL schemes", () => {
  const destinations = [
    ...[...aboutLinks, ...aboutNavLinks, ...companyNavLinks, ...partnershipLinks, ...products].map(([, href]) => href),
    ...homepageSolutions.map(([, , , href]) => href),
    ...solutionCards.map(([, , , href]) => href),
    ...slides.map(({ href }) => href).filter(Boolean),
  ];
  for (const href of destinations) {
    if (href.startsWith("/")) {
      assert.ok(!href.startsWith("//") && pages[href], href);
    } else {
      const url = new URL(href);
      assert.equal(url.protocol, "https:", href);
      assert.equal(url.username + url.password, "", href);
    }
  }
});

test("literal local image paths match files on disk", () => {
  function visit(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const file = join(dir, entry.name);
      if (entry.isDirectory()) visit(file);
      else if (entry.name.endsWith(".jsx")) {
        const source = readFileSync(file, "utf8");
        for (const [, name] of source.matchAll(/\/images\/([\w.-]+\.(?:webp|png|jpg|svg))/g)) {
          assert.ok(readdirSync("public/images").includes(name), `${file}: ${name}`);
        }
      }
    }
  }
  visit("src");
});
