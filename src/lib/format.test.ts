import { describe, expect, test } from "vitest";

import {
  formatDate,
  formatDaysCompact,
  formatHeadroomRatio,
  formatMoney,
  formatNumber,
  formatPercent,
  formatQuarterLabel,
  formatRatio,
  formatRelativeDays,
} from "./format";

const DASH = "—";
const MINUS = "−";

describe("formatMoney", () => {
  test("formats minor units as pounds and pence", () => {
    expect(formatMoney(125_000, "GBP")).toBe("£1,250.00");
  });

  test("shows negative money in parentheses, never with a minus sign", () => {
    expect(formatMoney(-125_000, "GBP")).toBe("(£1,250.00)");
  });

  test("abbreviates when compact", () => {
    expect(formatMoney(1_800_000_000, "GBP", { compact: true })).toBe("£18.0m");
    expect(formatMoney(250_000_000_000, "GBP", { compact: true })).toBe("£2.5bn");
    expect(formatMoney(75_000_00, "GBP", { compact: true })).toBe("£75.0k");
  });

  test("uses the right symbol for each currency", () => {
    expect(formatMoney(100, "EUR")).toBe("€1.00");
    expect(formatMoney(100, "USD")).toBe("$1.00");
    expect(formatMoney(100, "GBP", { symbol: false })).toBe("1.00");
  });

  test("accepts bigint minor units", () => {
    expect(formatMoney(BigInt(125_000), "GBP")).toBe("£1,250.00");
  });

  test("a missing amount is a dash, never zero", () => {
    expect(formatMoney(null)).toBe(DASH);
    expect(formatMoney(undefined)).toBe(DASH);
    expect(formatMoney(0)).toBe("£0.00");
  });
});

describe("formatRatio", () => {
  test("quotes two decimals with a trailing x", () => {
    expect(formatRatio(4.62)).toBe("4.62x");
    expect(formatRatio(3.1)).toBe("3.10x");
  });

  test("a missing or non-finite ratio is a dash", () => {
    expect(formatRatio(null)).toBe(DASH);
    expect(formatRatio(undefined)).toBe(DASH);
    expect(formatRatio(Number.NaN)).toBe(DASH);
    expect(formatRatio(Number.POSITIVE_INFINITY)).toBe(DASH);
  });

  // KNOWN ISSUE, owned by Milestone 1's rounding policy (docs/build-plan/mvp-plan.md).
  // The function's own comment says 4.4951x against a 4.50x limit must not be
  // shown as 4.50x, but toFixed(2) does exactly that. No display rounding is
  // safe without knowing the limit and its direction, so pass or breach must
  // come from the engine, not from the rounded figure. `test.fails` goes red
  // the day this behaviour changes, which forces this note to be revisited.
  test.fails("does not round a compliant ratio up to its limit", () => {
    expect(formatRatio(4.4951)).not.toBe("4.50x");
  });
});

describe("formatPercent and formatNumber", () => {
  test("formats a fraction as a percentage", () => {
    expect(formatPercent(0.1234)).toBe("12.34%");
    expect(formatPercent(0.16, 0)).toBe("16%");
    expect(formatPercent(null)).toBe(DASH);
  });

  test("adds thousands separators", () => {
    expect(formatNumber(1234567)).toBe("1,234,567");
    expect(formatNumber(1234.5, 1)).toBe("1,234.5");
    expect(formatNumber(undefined)).toBe(DASH);
  });
});

describe("formatHeadroomRatio", () => {
  test("always shows the sign", () => {
    expect(formatHeadroomRatio(0.6)).toBe("+0.60x");
    expect(formatHeadroomRatio(-0.12)).toBe(`${MINUS}0.12x`);
    expect(formatHeadroomRatio(0)).toBe("0.00x");
    expect(formatHeadroomRatio(null)).toBe(DASH);
  });
});

describe("formatDate", () => {
  test("uses day, short month, year", () => {
    expect(formatDate("2026-03-31")).toBe("31 Mar 2026");
    expect(formatDate(new Date(Date.UTC(2026, 11, 31, 12)))).toBe("31 Dec 2026");
  });

  test("a missing or invalid date is a dash", () => {
    expect(formatDate(null)).toBe(DASH);
    expect(formatDate("not a date")).toBe(DASH);
  });
});

describe("formatQuarterLabel", () => {
  // The function's comment gives the rule: "A borrower with a 31 March year
  // end has Q1 ending 30 June."
  test("a March year end has Q1 ending 30 June", () => {
    expect(formatQuarterLabel("2025-06-30", 3)).toBe("Q1 FY26");
    expect(formatQuarterLabel("2025-09-30", 3)).toBe("Q2 FY26");
    expect(formatQuarterLabel("2025-12-31", 3)).toBe("Q3 FY26");
    expect(formatQuarterLabel("2026-03-31", 3)).toBe("Q4 FY26");
  });

  test("a December year end follows the calendar", () => {
    expect(formatQuarterLabel("2026-03-31")).toBe("Q1 FY26");
    expect(formatQuarterLabel("2026-06-30")).toBe("Q2 FY26");
    expect(formatQuarterLabel("2026-09-30")).toBe("Q3 FY26");
    expect(formatQuarterLabel("2026-12-31")).toBe("Q4 FY26");
  });

  test("an invalid date is a dash", () => {
    expect(formatQuarterLabel("not a date")).toBe(DASH);
  });
});

describe("formatRelativeDays and formatDaysCompact", () => {
  const now = new Date(Date.UTC(2026, 11, 18));

  test("describes days relative to today", () => {
    expect(formatRelativeDays("2026-12-18", now)).toBe("today");
    expect(formatRelativeDays("2026-12-19", now)).toBe("tomorrow");
    expect(formatRelativeDays("2026-12-17", now)).toBe("yesterday");
    expect(formatRelativeDays("2026-12-30", now)).toBe("in 12 days");
    expect(formatRelativeDays("2026-12-15", now)).toBe("3 days ago");
  });

  test("compact day counts", () => {
    expect(formatDaysCompact(12)).toBe("12d");
    expect(formatDaysCompact(-3)).toBe(`${MINUS}3d`);
    expect(formatDaysCompact(null)).toBe(DASH);
  });
});
