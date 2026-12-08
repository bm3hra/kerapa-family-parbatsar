import { FamilyEvent, FamilyMember, Language } from '../types/archive';

const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MONTHS_SHORT_EN = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const MONTHS_HI = [
  'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
  'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर',
];

export interface ParsedCalendarDate {
  month: number; // 1..12
  day: number;   // 1..31
  year?: number;
}

export function parseCalendarDate(raw?: string): ParsedCalendarDate | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // YYYY-MM-DD
  const isoMatch = trimmed.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { year, month, day };
    }
  }

  // DD-MM-YYYY or DD/MM/YYYY
  const dmyMatch = trimmed.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const month = Number(dmyMatch[2]);
    const year = Number(dmyMatch[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { year, month, day };
    }
  }

  // MM-DD or DD-MM without year (assume DD-MM if first > 12, else MM-DD for ISO-like --MM-DD)
  const mdIsoMatch = trimmed.match(/^--?(\d{1,2})-(\d{1,2})$/);
  if (mdIsoMatch) {
    const month = Number(mdIsoMatch[1]);
    const day = Number(mdIsoMatch[2]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { month, day };
    }
  }

  // "15 Aug" / "15 August 1985" / "Aug 15"
  const lower = trimmed.toLowerCase();
  const monthIdx = MONTHS_SHORT_EN.findIndex((m, i) =>
    lower.includes(m.toLowerCase()) || lower.includes(MONTHS_EN[i].toLowerCase()),
  );
  if (monthIdx >= 0) {
    const numbers = trimmed.match(/\d+/g)?.map(Number) ?? [];
    const year = numbers.find((n) => n >= 1800 && n <= 2200);
    const day = numbers.find((n) => n >= 1 && n <= 31 && n !== year);
    if (day) {
      return { month: monthIdx + 1, day, year };
    }
  }

  return null;
}

export function formatCelebrationDate(raw: string | undefined, language: Language, includeYear = true): string {
  if (!raw) return '';
  const parsed = parseCalendarDate(raw);
  if (!parsed) return raw;
  const monthLabel = language === 'hi' ? MONTHS_HI[parsed.month - 1] : MONTHS_SHORT_EN[parsed.month - 1];
  if (includeYear && parsed.year) {
    return `${parsed.day} ${monthLabel} ${parsed.year}`;
  }
  return `${parsed.day} ${monthLabel}`;
}

export function getMonthLabel(month: number, language: Language): string {
  if (month < 1 || month > 12) return '';
  return language === 'hi' ? MONTHS_HI[month - 1] : MONTHS_EN[month - 1];
}

export function daysUntilNextOccurrence(month: number, day: number, now = new Date()): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), month - 1, day);
  if (next.getTime() < today.getTime()) {
    next = new Date(now.getFullYear() + 1, month - 1, day);
  }
  const diffMs = next.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function formatCountdownLabel(daysUntil: number, language: Language): string {
  if (daysUntil === 0) return language === 'hi' ? 'आज' : 'Today';
  if (daysUntil === 1) return language === 'hi' ? 'कल' : 'Tomorrow';
  if (daysUntil <= 30) {
    return language === 'hi' ? `${daysUntil} दिन शेष` : `In ${daysUntil} days`;
  }
  const months = Math.floor(daysUntil / 30);
  if (months === 1) return language === 'hi' ? 'अगले माह' : 'Next month';
  return language === 'hi' ? `${months} माह बाद` : `In ${months} months`;
}

export interface CelebrationRecord {
  id: string;
  kind: 'birthday' | 'anniversary';
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  dateRaw: string;
  parsed: ParsedCalendarDate | null;
  daysUntil: number | null;
  memberId?: string;
  photoUrl?: string;
  city?: string;
  isDemoData?: boolean;
  source: 'member' | 'event';
}

export function buildCelebrationsList(
  members: FamilyMember[],
  events: FamilyEvent[],
  now = new Date(),
): CelebrationRecord[] {
  const list: CelebrationRecord[] = [];
  const memberById = new Map(members.map((m) => [m.id, m]));
  const seenAnniversaryPairs = new Set<string>();

  for (const m of members) {
    if (m.birthDate && m.birthDate.trim()) {
      const parsed = parseCalendarDate(m.birthDate);
      list.push({
        id: `bday_${m.id}`,
        kind: 'birthday',
        titleEn: m.fullName,
        titleHi: m.fullNameHi || m.fullName,
        subtitleEn: m.city ? `${m.city} · Gen ${m.generation}` : `${m.nativeVillage} · Gen ${m.generation}`,
        subtitleHi: m.city ? `${m.city} · पीढ़ी ${m.generation}` : `${m.nativeVillage} · पीढ़ी ${m.generation}`,
        dateRaw: m.birthDate.trim(),
        parsed,
        daysUntil: parsed ? daysUntilNextOccurrence(parsed.month, parsed.day, now) : null,
        memberId: m.id,
        photoUrl: m.photoUrl,
        city: m.city || m.nativeVillage,
        isDemoData: m.isDemoData,
        source: 'member',
      });
    }

    if (m.marriageAnniversary && m.marriageAnniversary.trim()) {
      const spouse = m.spouseId ? memberById.get(m.spouseId) : undefined;
      const pairKey = spouse
        ? [m.id, spouse.id].sort().join('__') + '__' + m.marriageAnniversary.trim()
        : `${m.id}__${m.marriageAnniversary.trim()}`;

      if (!seenAnniversaryPairs.has(pairKey)) {
        seenAnniversaryPairs.add(pairKey);
        const parsed = parseCalendarDate(m.marriageAnniversary);
        const partnerEn = spouse ? spouse.fullName : m.spouseName;
        const partnerHi = spouse ? spouse.fullNameHi || spouse.fullName : m.spouseName;

        list.push({
          id: `anniv_${m.id}`,
          kind: 'anniversary',
          titleEn: partnerEn ? `${m.fullName} & ${partnerEn}` : m.fullName,
          titleHi: partnerHi ? `${m.fullNameHi || m.fullName} एवं ${partnerHi}` : m.fullNameHi || m.fullName,
          subtitleEn: m.city ? `${m.city} · Marriage Anniversary` : `${m.nativeVillage} · Marriage Anniversary`,
          subtitleHi: m.city ? `${m.city} · विवाह वर्षगाँठ` : `${m.nativeVillage} · विवाह वर्षगाँठ`,
          dateRaw: m.marriageAnniversary.trim(),
          parsed,
          daysUntil: parsed ? daysUntilNextOccurrence(parsed.month, parsed.day, now) : null,
          memberId: m.id,
          photoUrl: m.photoUrl || spouse?.photoUrl,
          city: m.city || m.nativeVillage,
          isDemoData: m.isDemoData,
          source: 'member',
        });
      }
    }
  }

  for (const ev of events) {
    if (ev.category === 'birthday' || ev.category === 'anniversary') {
      const parsed = parseCalendarDate(ev.eventDate);
      list.push({
        id: `evt_${ev.id}`,
        kind: ev.category,
        titleEn: ev.title,
        titleHi: ev.titleHi || ev.title,
        subtitleEn: ev.location || (ev.category === 'birthday' ? 'Family Birthday' : 'Marriage Anniversary'),
        subtitleHi: ev.location || (ev.category === 'birthday' ? 'पारिवारिक जन्मदिन' : 'विवाह वर्षगाँठ'),
        dateRaw: ev.eventDate,
        parsed,
        daysUntil: parsed ? daysUntilNextOccurrence(parsed.month, parsed.day, now) : null,
        city: ev.location,
        isDemoData: ev.isDemoData,
        source: 'event',
      });
    }
  }

  return list.sort((a, b) => {
    const aDays = a.daysUntil ?? 9999;
    const bDays = b.daysUntil ?? 9999;
    if (aDays !== bDays) return aDays - bDays;
    return a.titleEn.localeCompare(b.titleEn);
  });
}
