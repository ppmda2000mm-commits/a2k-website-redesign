import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { pages } from "../src/data/routes.js";
import { locations } from "../src/data/countries.js";
import {
  aboutNavLinks,
  companyNavLinks,
  partnershipLinks,
} from "../src/data/navigation.js";
import { homepageSolutions } from "../src/data/home.js";
import { solutionCards } from "../src/data/solutions.js";

const imageExists = (name) =>
  existsSync(
    fileURLToPath(new URL(`../public/images/${name}`, import.meta.url)),
  );

test("navigation destinations have page metadata", () => {
  for (const [, path] of [
    ...aboutNavLinks,
    ...companyNavLinks,
    ...partnershipLinks,
  ]) {
    assert.ok(pages[path], path);
  }
  for (const path of Object.keys(locations)) assert.ok(pages[path], path);
});

test("country, solution and partnership images exist", () => {
  const partnership = JSON.parse(
    readFileSync(new URL("../src/partnershipContent.json", import.meta.url)),
  );
  const images = [
    ...Object.values(locations).flatMap(({ image, team }) => [image, team]),
    ...solutionCards.map(([, , image]) => image),
    ...homepageSolutions.map(([, image]) => image.replace("/images/", "")),
    ...partnership.types.map(({ image }) => image),
    ...Array.from({ length: 5 }, (_, i) => `hero-${i + 1}.webp`),
  ].filter(Boolean);
  for (const image of images) assert.ok(imageExists(image), image);
});
