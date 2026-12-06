/**
 * Persian (Jalali) date and number formatting.
 *
 * The Adagio API returns two shapes of `published_at`:
 *  1. normal ISO-8601 Gregorian values   "2026-11-23T15:26:31+03:30"
 *  2. Jalali years written in ISO shape  "1405-05-17T11:11:11+03:25:44"
 *     — with a broken timezone offset (seconds) that Date.parse() rejects.
 *
 * Values shaped like (2) are detected by their year range and converted from
 * the Persian calendar to their real Gregorian instant before formatting, so
 * every post renders as a proper Persian date such as "۱۷ مرداد ۱۴۰۵".
 * Display uses UTC, which matches how the reference site renders these dates.
 */

/** Asia/Tehran is UTC+03:30; assumed for values whose offset is unusable. */
const TEHRAN_OFFSET_MS = 3.5 * 60 * 60 * 1000;

const DAY_MS = 86_400_000;

/** "۱۷ مرداد ۱۴۰۵" — Persian digits, Persian calendar, UTC date. */
const DATE_FORMATTER = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** Numeric Persian-calendar parts, used to convert Jalali -> Gregorian. */
const PERSIAN_PARTS_FORMATTER = new Intl.DateTimeFormat("en-u-ca-persian", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  timeZone: "UTC",
});

const NUMBER_FORMATTER = new Intl.NumberFormat("fa-IR");

/** Year, month, day and optional time at the start of an API date value. */
const COMPONENTS_PATTERN =
  /^(\d{4})-(\d{2})-(\d{2})(?:[Tt ](\d{2}):(\d{2}):(\d{2}))?/;

export interface ParsedApiDate {
  /** Epoch milliseconds of the instant the value refers to. */
  epoch: number;
  /** ISO-8601 string in UTC, for machine-readable <time dateTime> values. */
  iso: string;
}

function toParsed(epoch: number): ParsedApiDate {
  return { epoch, iso: new Date(epoch).toISOString() };
}

/** Numeric key (y*10000 + m*100 + d) of the Persian-calendar day at `epoch`. */
function persianDayKey(epoch: number): number {
  let year = 0;
  let month = 0;
  let day = 0;
  for (const part of PERSIAN_PARTS_FORMATTER.formatToParts(epoch)) {
    if (part.type === "year") year = Number(part.value);
    else if (part.type === "month") month = Number(part.value);
    else if (part.type === "day") day = Number(part.value);
  }
  return year * 10000 + month * 100 + day;
}

/**
 * Convert a Persian-calendar date to the UTC timestamp of that same day.
 * Uses a binary search over the (Intl-backed) Persian calendar, which keeps
 * this dependency-free and exact for every date in a reasonable range.
 * Returns null when the date does not exist (e.g. Esfand 30 in a non-leap year).
 */
function jalaliDayToUtc(jy: number, jm: number, jd: number): number | null {
  if (jy < 1000 || jy > 1600 || jm < 1 || jm > 12 || jd < 1 || jd > 31) {
    return null;
  }

  const target = jy * 10000 + jm * 100 + jd;
  let lo = Date.UTC(jy + 621, 0, 1);
  let hi = Date.UTC(jy + 623, 0, 1);

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2 / DAY_MS) * DAY_MS;
    if (mid === lo) {
      lo += DAY_MS;
      continue;
    }
    if (persianDayKey(mid) < target) lo = mid;
    else hi = mid;
  }

  return persianDayKey(lo) === target ? lo : null;
}

/**
 * Parse an API date value into an instant, tolerating Jalali years and broken
 * timezone offsets. Returns null for missing/unusable values.
 */
export function parseApiDate(value: string | null | undefined): ParsedApiDate | null {
  if (!value) return null;

  const match = COMPONENTS_PATTERN.exec(value);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const secondsOfDay =
      Number(match[4] ?? 0) * 3600 + Number(match[5] ?? 0) * 60 + Number(match[6] ?? 0);

    if (year < 1600) {
      // Jalali year written in ISO shape (with an unusable offset).
      const dayStart = jalaliDayToUtc(year, month, day);
      if (dayStart !== null) return toParsed(dayStart + secondsOfDay * 1000 - TEHRAN_OFFSET_MS);
      return null;
    }

    const epoch = Date.parse(value);
    if (!Number.isNaN(epoch)) return toParsed(epoch);

    // Gregorian date with a broken offset: assume Tehran time.
    return toParsed(Date.UTC(year, month - 1, day) + secondsOfDay * 1000 - TEHRAN_OFFSET_MS);
  }

  const epoch = Date.parse(value);
  return Number.isNaN(epoch) ? null : toParsed(epoch);
}

/** "۱۷ مرداد ۱۴۰۵", or the raw value when it cannot be parsed. */
export function formatPersianDate(value: string | null | undefined): string | null {
  if (!value) return null;
  const parsed = parseApiDate(value);
  return parsed ? DATE_FORMATTER.format(parsed.epoch) : value;
}

/** ISO-8601 (UTC) string for a <time dateTime="..."> attribute. */
export function toIsoDateAttr(value: string | null | undefined): string | null {
  return parseApiDate(value)?.iso ?? null;
}

/** Persian digits: 53 -> "۵۳". */
export function formatPersianNumber(value: number): string {
  return NUMBER_FORMATTER.format(value);
}
