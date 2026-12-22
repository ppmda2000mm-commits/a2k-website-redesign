import test from "node:test";
import assert from "node:assert/strict";
import {
  buildGmailComposeUrl,
  maxComposeUrlLength,
  openGmailCompose,
} from "../src/emailComposition.js";

test("compose URL preserves submitted values and repeated fields", () => {
  const form = new FormData();
  form.append("Name", "Zoë & Min");
  form.append("Collaboration", "Partnership");
  form.append("Collaboration", "Software");
  form.append("Message", "Hello + café\n第二行");
  const url = new URL(
    buildGmailComposeUrl(form, "Website Contact Inquiry", [
      ["Name", "Name"],
      ["Collaboration", "Collaboration"],
      ["Message", "Message"],
    ]),
  );
  assert.equal(url.origin, "https://mail.google.com");
  assert.equal(url.searchParams.get("to"), "info@a2000.net");
  assert.equal(url.searchParams.get("su"), "Website Contact Inquiry");
  assert.equal(
    url.searchParams.get("body"),
    "Name: Zoë & Min\r\n\r\nCollaboration: Partnership, Software\r\n\r\nMessage: Hello + café\r\n第二行",
  );
});

test("blocked compose tabs return a fallback signal", () => {
  const previous = globalThis.window;
  globalThis.window = { open: () => null };
  try {
    assert.equal(openGmailCompose(buildGmailComposeUrl(new FormData(), "Inquiry", [])), false);
  } finally {
    if (previous === undefined) delete globalThis.window;
    else globalThis.window = previous;
  }
});

test("compose opens synchronously without an opener", () => {
  const previous = globalThis.window;
  let destination;
  const tab = {
    opener: {},
    location: {
      replace: (url) => {
        destination = url;
      },
    },
  };
  globalThis.window = {
    open: (url, target) => {
      assert.equal(url, "about:blank");
      assert.equal(target, "_blank");
      return tab;
    },
  };
  try {
    const url = buildGmailComposeUrl(new FormData(), "Inquiry", []);
    assert.equal(openGmailCompose(url), true);
    assert.equal(tab.opener, null);
    assert.equal(destination, url);
  } finally {
    if (previous === undefined) delete globalThis.window;
    else globalThis.window = previous;
  }
});

test("compose rejects unexpected destinations and oversized URLs", () => {
  const valid = buildGmailComposeUrl(new FormData(), "Inquiry", []);
  for (const url of [
    "javascript:alert(1)",
    "https://mail.google.com.evil.example/mail/?view=cm",
    valid.replace("info%40a2000.net", "other%40example.com"),
    `${valid}&to=other%40example.com`,
    `${valid}${"x".repeat(maxComposeUrlLength)}`,
  ]) assert.equal(openGmailCompose(url), false);
});

test("form values cannot inject compose parameters", () => {
  const form = new FormData();
  form.append("Message", "  &to=other@example.com\n你好 + café  ");
  const url = new URL(buildGmailComposeUrl(form, "Inquiry & follow-up", [["Message", "Message"]]));
  assert.equal(url.searchParams.getAll("to").length, 1);
  assert.equal(url.searchParams.get("to"), "info@a2000.net");
  assert.equal(url.searchParams.get("body"), "Message: &to=other@example.com\r\n你好 + café");
});
