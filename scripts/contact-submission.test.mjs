import assert from "node:assert/strict";
import test from "node:test";
import { readContactSubmission, hasSubmissionConfirmation, deliverContactSubmission } from "../src/lib/contact-submission.ts";

const valid = { kind: "contact", name: "Test Person", email: "test@example.com", topic: "Collaboration", message: "A message" };
const config = { actionUrl: "https://forms.example/formResponse", fields: { name: "entry.name", email: "emailAddress", topic: "entry.topic", message: "entry.message" } };

test("rejects invalid contact data and honeypots", () => {
  assert.ok(readContactSubmission(valid));
  for (const value of [null, [], { ...valid, email: "invalid" }, { ...valid, name: " " }, { ...valid, message: "" }, { ...valid, website: "spam" }, { ...valid, message: "x".repeat(6001) }]) {
    assert.equal(readContactSubmission(value), null);
  }
});

test("participation requires consent and retains the application fields", () => {
  const input = { kind: "participation", email: "test@example.com", artistName: "Artist", realName: "Name", social: "@artist", city: "Heraklion", role: "Rapper", intro: "Introduction", motivation: "Motivation", musicLink: "https://example.com/music", consent: true };
  assert.equal(readContactSubmission({ ...input, consent: false }), null);
  const submission = readContactSubmission(input);
  assert.equal(submission.name, "Name");
  for (const value of ["Artist", "@artist", "Heraklion", "Rapper", "Introduction", "Motivation", "https://example.com/music"]) assert.ok(submission.message.includes(value));
});

test("requires visible confirmation and rejects validation, script, and closed-form pages", () => {
  assert.equal(hasSubmissionConfirmation("<div>Your response has been recorded.</div>"), true);
  assert.equal(hasSubmissionConfirmation("<div>Η απάντησή σας έχει καταγραφεί.</div>"), true);
  for (const html of ["", "<div>This form is no longer accepting responses.</div>", '<script>const message = "Your response has been recorded.";</script>', '<form id="mG61Hd" action="/formResponse"><p>Your response has been recorded.</p></form>']) assert.equal(hasSubmissionConfirmation(html), false);
});

test("a provider HTTP 200 without a recorded-response receipt is not success", async () => {
  const submission = readContactSubmission(valid);
  assert.equal(await deliverContactSubmission(submission, config, async () => new Response('<form action="/formResponse">Required field</form>', { status: 200 })), false);
});

test("sends the configured fields and accepts an acknowledged submission", async () => {
  const submission = readContactSubmission(valid);
  const result = await deliverContactSubmission(submission, config, async (url, options) => {
    assert.equal(new URL(url).searchParams.get("hl"), "en");
    assert.equal(options.method, "POST");
    assert.equal(options.body.get("entry.name"), "Test Person");
    assert.equal(options.body.get("emailAddress"), "test@example.com");
    assert.equal(options.body.get("entry.message"), "A message");
    return new Response("<div>Your response has been recorded.</div>", { status: 200 });
  });
  assert.equal(result, true);
});

test("provider errors never produce a success result", async () => {
  const submission = readContactSubmission(valid);
  assert.equal(await deliverContactSubmission(submission, config, async () => new Response("Unavailable", { status: 503 })), false);
  await assert.rejects(deliverContactSubmission(submission, config, async () => { throw new Error("Network failure"); }));
});
