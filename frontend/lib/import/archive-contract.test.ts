import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { archiveProblems, type ImportAdapter } from "./archive.ts";
import { devpostAdapter } from "./devpost.ts";

const fixtures = join(dirname(fileURLToPath(import.meta.url)), "fixtures");

/**
 * The shape every import adapter has to produce.
 *
 * DoraHacks will plug in beside Devpost. Running both through this suite is
 * what keeps a second source from inventing its own archive, which is the
 * only way the claim flow and the labelled pages can stay shared.
 */
export function assertAdapterContract(adapter: ImportAdapter, sample: { sourceUrl: string; body: string }) {
  const archive = adapter.parse(sample);

  expect(archive.provider).toBe(adapter.provider);
  expect(archiveProblems(archive)).toEqual([]);
  expect(archive.sourceUrl).toBe(sample.sourceUrl);
}

describe("archive contract", () => {
  it("is satisfied by the Devpost adapter", () => {
    assertAdapterContract(devpostAdapter, {
      sourceUrl: "https://stellar-ledger.devpost.com/",
      body: readFileSync(join(fixtures, "gallery.json"), "utf8"),
    });
  });
});
