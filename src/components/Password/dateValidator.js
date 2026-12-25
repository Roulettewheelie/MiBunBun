const MONTHS = {
  january: 1, jan: 1,
  february: 2, feb: 2,
  march: 3, mar: 3,
  april: 4, apr: 4,
  may: 5,
  june: 6, jun: 6,
  july: 7, jul: 7,
  august: 8, aug: 8,
  september: 9, sep: 9, sept: 9,
  october: 10, oct: 10,
  november: 11, nov: 11,
  december: 12, dec: 12,
};

const WORD_DAYS = {
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10,
  eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17,
  eighteenth: 18, nineteenth: 19, twentieth: 20, twentyfirst: 21, 'twenty-first': 21, twentisecond: 22,
  'twenty-second': 22, twentythird: 23, 'twenty-third': 23, twentyfourth: 24, 'twenty-fourth': 24,
  twentyfifth: 25, 'twenty-fifth': 25, twentysixth: 26, 'twenty-sixth': 26, twentyseventh: 27,
  'twenty-seventh': 27, twentyeighth: 28, 'twenty-eighth': 28, twentyninth: 29, 'twenty-ninth': 29,
  thirtieth: 30, thirtyfirst: 31, 'thirty-first': 31,
};

function normalizeYear(y) {
  const n = parseInt(y, 10);
  if (Number.isNaN(n)) return null;
  if (y.length === 2) return n === 26 ? 2026 : 2000 + n;
  if (y.length === 4) return n;
  return null;
}

function isValidDate(y, m, d) {
  if (!y || !m || !d) return false;
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function matchesTarget(y, m, d) {
  // Target: November 4, 2026. We also accept 04/11/2026 (day-first) as equivalent.
  return y === 2026 && ((m === 11 && d === 4));
}

export function validateAnniversaryDate(input) {
  if (!input || typeof input !== 'string') return { ok: false };

  const raw = input.trim().toLowerCase();
  if (!raw) return { ok: false };

  // Keep a cleaned version for word/number parsing
  const cleaned = raw
    .replace(/[,]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // 1) ISO / numeric with separators: yyyy-mm-dd, mm/dd/yyyy, dd/mm/yyyy, dd.mm.yyyy, mm.dd.yyyy
  const sepMatch = cleaned.match(/^(\d{1,4})\s*([./-])\s*(\d{1,2})\s*\2\s*(\d{1,4})$/);
  if (sepMatch) {
    let a = sepMatch[1];
    const b = sepMatch[3];
    let c = sepMatch[4];
    let y, m, d;
    if (a.length === 4) {
      // yyyy-mm-dd
      y = normalizeYear(a); m = parseInt(b, 10); d = parseInt(c, 10);
      if (isValidDate(y, m, d) && matchesTarget(y, m, d)) return { ok: true, normalized: '2026-11-04' };
      return { ok: false };
    } else {
      // ambiguous mm/dd or dd/mm. Accept if either resolves to target date.
      const n1 = parseInt(a, 10);
      const n2 = parseInt(b, 10);
      const yv = normalizeYear(c);
      // US mm/dd
      if (isValidDate(yv, n1, n2) && matchesTarget(yv, n1, n2)) return { ok: true, normalized: '2026-11-04' };
      // day-first dd/mm
      if (isValidDate(yv, n2, n1) && matchesTarget(yv, n2, n1)) return { ok: true, normalized: '2026-11-04' };
      return { ok: false };
    }
  }

  // 2) numeric with spaces: "11 04 2026" or "04 11 2026" or "2026 11 04"
  const spaceNums = cleaned.match(/^(\d{1,4})\s+(\d{1,2})\s+(\d{2,4})$/);
  if (spaceNums) {
    const a = spaceNums[1], b = spaceNums[2], c = spaceNums[3];
    if (a.length === 4) {
      const y = normalizeYear(a); const m = parseInt(b, 10); const d = parseInt(c, 10);
      if (isValidDate(y, m, d) && matchesTarget(y, m, d)) return { ok: true, normalized: '2026-11-04' };
    } else {
      const y = normalizeYear(c); const n1 = parseInt(a, 10); const n2 = parseInt(b, 10);
      if (isValidDate(y, n1, n2) && matchesTarget(y, n1, n2)) return { ok: true, normalized: '2026-11-04' };
      if (isValidDate(y, n2, n1) && matchesTarget(y, n2, n1)) return { ok: true, normalized: '2026-11-04' };
    }
    return { ok: false };
  }

  // 3) textual month formats
  // Remove ordinal suffixes from numbers like 4th, and stray dots on month
  // abbreviations like "nov."
  const deOrdinal = cleaned
    .replace(/\b(\d{1,2})(st|nd|rd|th)\b/g, '$1')
    .replace(/\b([a-z]{3,9})\./g, '$1');
  // "november 4 2026" / "nov 4 2026"
  const mdy = deOrdinal.match(/^([a-z]+)\s+(\d{1,2})\s+(\d{2,4})$/);
  if (mdy) {
    const m = MONTHS[mdy[1]];
    const d = parseInt(mdy[2], 10);
    const y = normalizeYear(mdy[3]);
    if (isValidDate(y, m, d) && matchesTarget(y, m, d)) return { ok: true, normalized: '2026-11-04' };
    return { ok: false };
  }

  // "4 november 2026"
  const dmy = deOrdinal.match(/^(\d{1,2})\s+([a-z]+)\s+(\d{2,4})$/);
  if (dmy) {
    const d = parseInt(dmy[1], 10);
    const m = MONTHS[dmy[2]];
    const y = normalizeYear(dmy[3]);
    if (isValidDate(y, m, d) && matchesTarget(y, m, d)) return { ok: true, normalized: '2026-11-04' };
    return { ok: false };
  }

  // "november fourth 2026" / "fourth november 2026"
  const words = deOrdinal.split(' ').filter(Boolean);
  if (words.length === 3) {
    // month dayword year
    if (MONTHS[words[0]] && WORD_DAYS[words[1]]) {
      const m = MONTHS[words[0]];
      const d = WORD_DAYS[words[1]];
      const y = normalizeYear(words[2]);
      if (isValidDate(y, m, d) && matchesTarget(y, m, d)) return { ok: true, normalized: '2026-11-04' };
    }
    // dayword month year
    if (WORD_DAYS[words[0]] && MONTHS[words[1]]) {
      const d = WORD_DAYS[words[0]];
      const m = MONTHS[words[1]];
      const y = normalizeYear(words[2]);
      if (isValidDate(y, m, d) && matchesTarget(y, m, d)) return { ok: true, normalized: '2026-11-04' };
    }
  }

  // "4th of november 2026" / "november the 4th 2026" loose forms
  const loose = deOrdinal.replace(/\b(the|of)\b/g, ' ').replace(/\s+/g, ' ').trim();
  if (loose !== deOrdinal) {
    return validateAnniversaryDate(loose);
  }

  return { ok: false };
}
