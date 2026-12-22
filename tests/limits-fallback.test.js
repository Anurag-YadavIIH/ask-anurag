// When Upstash Redis can't be reached, the chat must stay up with an in-memory count.
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { createLimiter, _resetMemory } from "../lib/limits.js";

const env = { UPSTASH_REDIS_REST_URL: "https://gone.invalid", UPSTASH_REDIS_REST_TOKEN: "t", PER_VISITOR_DAILY: "2", FALLBACK_DAILY: "3" };
const realFetch = globalThis.fetch;
const realError = console.error;

beforeEach(() => {
  _resetMemory();
  console.error = () => {};
  globalThis.fetch = async () => {
    throw new TypeError("fetch failed");
  };
});
afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realError;
});

test("a dead Redis doesn't stop the chat, and visitor limits still apply", async () => {
  const lim = createLimiter({ env });
  assert.deepEqual(await lim.consume("1.1.1.1"), { allowed: true, remaining: 1 });
  assert.deepEqual(await lim.consume("1.1.1.1"), { allowed: true, remaining: 0 });
  assert.equal((await lim.consume("1.1.1.1")).reason, "visitor");
});

test("the lower fallback cap limits everyone together", async () => {
  const lim = createLimiter({ env });
  for (const ip of ["1.1.1.1", "2.2.2.2", "3.3.3.3"]) assert.equal((await lim.consume(ip)).allowed, true);
  assert.equal((await lim.consume("4.4.4.4")).reason, "global");
});

test("a refund goes back to the memory count", async () => {
  const lim = createLimiter({ env });
  await lim.consume("1.1.1.1");
  await lim.refund("1.1.1.1");
  assert.equal((await lim.consume("1.1.1.1")).remaining, 1);
});

test("Redis is used again as soon as it answers", async () => {
  const lim = createLimiter({ env });
  await lim.consume("1.1.1.1");
  globalThis.fetch = async () => ({ ok: true, json: async () => [{ result: 1 }, { result: 1 }, { result: 1 }, { result: 1 }] });
  assert.deepEqual(await lim.consume("1.1.1.1"), { allowed: true, remaining: 1 });
});

test("without Redis configured, the normal global cap applies", async () => {
  const lim = createLimiter({ env: { GLOBAL_DAILY: "4", FALLBACK_DAILY: "1" } });
  for (const ip of ["1.1.1.1", "2.2.2.2", "3.3.3.3", "4.4.4.4"]) assert.equal((await lim.consume(ip)).allowed, true);
  assert.equal((await lim.consume("5.5.5.5")).reason, "global");
});
