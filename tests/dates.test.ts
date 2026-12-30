import { describe, expect, it } from "vitest";

import {
  formatEasternDateTime,
  parseInstant,
} from "../src/utils/dates";

describe("Email date formatting", () => {
  it("formats winter dates in EST", () => {
    const result = formatEasternDateTime(
      parseInstant("2027-01-16T17:30:00Z"),
    );

    expect(result).toMatch(/12:30\s*PM\s*EST/);
  });

  it("formats summer dates in EDT", () => {
    const result = formatEasternDateTime(
      parseInstant("2027-07-16T17:30:00Z"),
    );

    expect(result).toMatch(/1:30\s*PM\s*EDT/);
  });

  it("rejects timestamps without explicit offsets", () => {
    expect(() =>
      parseInstant("2027-01-16T12:30:00"),
    ).toThrow();
  });

  it("recognizes equivalent instants", () => {
    const utc = parseInstant("2027-01-16T17:30:00Z");
    const eastern = parseInstant(
      "2027-01-16T12:30:00-05:00",
    );

    expect(utc.getTime()).toBe(eastern.getTime());
  });

  it("rejects invalid dates", () => {
    expect(() => parseInstant("invalid-date")).toThrow();
  });
});