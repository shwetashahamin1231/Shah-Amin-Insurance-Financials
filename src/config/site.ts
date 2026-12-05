/**
 * ════════════════════════════════════════════════════════════════════
 *  SITE CONFIG — the one place for your business details
 * ════════════════════════════════════════════════════════════════════
 *  Every phone number, email, address, hour and disclaimer on the site
 *  is read from this file. Change a value here and it updates everywhere
 *  (header, footer, contact page, booking page, structured data…).
 *
 *  • Only edit the text between the quotes.
 *  • Anything marked  TODO  is a placeholder waiting for real details.
 *  • This file must stay plain data (no imports) — the build config
 *    reads it too.
 * ════════════════════════════════════════════════════════════════════
 */

export type AdvisorId = 'gautam' | 'shweta';

export interface Advisor {
  id: AdvisorId;
  name: string;
  /** Short first name used on buttons, e.g. "Call Gautam". */
  firstName: string;
  title: string;
  /** Phone number exactly as visitors should see it. */
  phone: string;
  /** Same number in international format for tap-to-call links (no spaces). */
  phoneHref: string;
  email: string;
  /** Initials shown on the portrait placeholder until a headshot is added. */
  initials: string;
}

/** YouTube channel (the "Watch & learn" videos are listed in src/data/videos.ts). */
const YOUTUBE_URL = 'https://www.youtube.com/@ShwetaShahAmin-h9u';

export const SITE = {
  name: 'Shah & Amin Financial Services',
  shortName: 'Shah & Amin',
  legalName: 'Shah & Amin Financial Services',

  /** Your live web address, no trailing slash. Must match Settings → Pages → Custom domain on GitHub. */
  url: 'https://www.shahandamin.com',

  foundedYear: 2000,
  founder: 'Gautam Shah',
  locale: 'en-US',

  /** Used for search results and link previews when a page has no description of its own. */
  description:
    'Family-owned insurance and retirement planning since 2000. Life insurance, annuities, IRAs, 401(k) rollovers, health insurance, Medicare plans, long-term care, disability income and travel insurance.',

  // No shared business email and no office: each advisor's own email is in ADVISORS below,
  // and meetings are by phone, by video, or in person at a place that suits the client.

  /** States where we are licensed (shown in the footer, contact and disclaimers, and to search engines). */
  licensedStates: [
    { name: 'New Jersey', code: 'NJ' },
    { name: 'New York', code: 'NY' },
    { name: 'Pennsylvania', code: 'PA' },
    { name: 'Maryland', code: 'MD' },
    { name: 'Maine', code: 'ME' },
    { name: 'North Carolina', code: 'NC' },
    { name: 'Georgia', code: 'GA' },
    { name: 'Tennessee', code: 'TN' },
    { name: 'Florida', code: 'FL' },
    { name: 'Texas', code: 'TX' },
  ],
  /** Home base (the office is in this state). */
  homeState: 'New Jersey',

  /** Google review link for the "Leave us a review" buttons. TODO: paste the link from your Google Business Profile. */
  googleReviewUrl: '',

  youtubeUrl: YOUTUBE_URL,

  /**
   * Social profiles: shown in the footer and given to search engines.
   * Add full URLs, e.g. { label: 'Facebook', url: 'https://facebook.com/…' }
   */
  social: [{ label: 'YouTube', url: YOUTUBE_URL }] as { label: string; url: string }[],
} as const;

/**
 * Visitor statistics. Cloudflare Web Analytics sets no cookies and collects no
 * personal data, so no cookie banner is needed. Paste the token from
 * dash.cloudflare.com → Analytics & Logs → Web Analytics → Add a site
 * (the value of "token" in the snippet it shows). Empty = off.
 */
export const ANALYTICS = {
  cloudflareToken: '',
};

/**
 * Builds an email address from its two halves. This file is also bundled into
 * the booking form's script, and writing addresses whole would put them in
 * that file for spam bots to find (pages use <EmailLink>: src/lib/email.ts).
 */
const emailAddress = (user: string, domain: string) => [user, domain].join('@');

/** Both advisors. Phone numbers confirmed from the October 19, 2026 event poster. */
export const ADVISORS: Record<AdvisorId, Advisor> = {
  gautam: {
    id: 'gautam',
    name: 'Gautam Shah',
    firstName: 'Gautam',
    title: 'Founder & Principal Advisor', // TODO: confirm title
    phone: '(973) 722-9191',
    phoneHref: '+19737229191',
    email: emailAddress('gautampanna.shah', 'gmail.com'),
    initials: 'GS',
  },
  shweta: {
    id: 'shweta',
    name: 'Shweta Shah Amin',
    firstName: 'Shweta',
    title: 'Partner & Advisor', // TODO: confirm title
    phone: '(732) 543-9835',
    phoneHref: '+17325439835',
    email: emailAddress('shwetashahamin1231', 'gmail.com'),
    initials: 'SA',
  },
};

export const ADVISOR_LIST: Advisor[] = [ADVISORS.gautam, ADVISORS.shweta];

/**
 * Opening hours. All times are Eastern Time (New York).
 * The booking calendar and the "Open now" indicator both read these.
 */
export const HOURS = {
  timeZone: 'America/New_York',
  timeZoneLabel: 'ET',
  /** 24-hour clock. */
  open: '11:00',
  close: '19:00',
  /** 0 = Sunday … 6 = Saturday. We're open every day. */
  openDays: [0, 1, 2, 3, 4, 5, 6],
  /** Wording used across the site. */
  summary: 'Open 7 days a week, 11:00 AM – 7:00 PM Eastern',
  short: 'Daily 11 AM – 7 PM ET',
  holidayNote: 'Closed on U.S. federal holidays',
  /**
   * Federal holidays: close on the holiday itself, and also on the weekday the
   * government observes it when the holiday falls on a weekend (e.g. Friday
   * July 3, 2026 for Saturday July 4). Set closeOnObservedDay to false to stay
   * open on those observed weekdays.
   */
  closeOnHoliday: true,
  closeOnObservedDay: true,
} as const;

/**
 * Medicare plan counts for the CMS disclaimer below: how many insurance companies
 * ("organizations") you represent for Medicare Advantage / Part D, and how many plans
 * ("products") they offer in your area. While either is null, the "Currently we
 * represent …" sentence is left out (the owners' decision, November 2026 — note that
 * CMS's standard wording includes it). Put both numbers in, e.g. organizations: 6,
 * and the sentence appears again everywhere automatically.
 */
export const MEDICARE_COUNTS: { organizations: number | null; products: number | null } = {
  organizations: null,
  products: null,
};
const countsSentence =
  MEDICARE_COUNTS.organizations !== null && MEDICARE_COUNTS.products !== null
    ? ` Currently we represent ${MEDICARE_COUNTS.organizations} organizations which offer ${MEDICARE_COUNTS.products} products in your area.`
    : '';

/** "Licensed insurance producer · NPN 1234567 · NJ resident license #890" — parts appear once filled in. */
function producerLine(npn: string, njLicense: string): string {
  return ['Licensed insurance producer', npn && `NPN ${npn}`, njLicense && `New Jersey resident license #${njLicense}`].filter(Boolean).join(' · ');
}

/**
 * Licenses & disclaimers shown in the footer and on the Disclaimers page.
 * TODO: fill in license numbers and MEDICARE_COUNTS above, then have your
 * compliance contact / FMO approve the final wording.
 */
export const COMPLIANCE = {
  /** TODO: put each advisor's NPN and New Jersey resident license number between the quotes. */
  licenses: [
    { name: 'Gautam Shah', detail: producerLine(/* NPN */ '', /* NJ license */ '') },
    { name: 'Shweta Shah Amin', detail: producerLine(/* NPN */ '', /* NJ license */ '') },
  ],
  /**
   * CMS-required Third-Party Marketing Organization (TPMO) disclaimer — standardized
   * wording from 42 CFR 422.2267(e)(41) as revised for contract year 2027 (applies to
   * marketing from October 1, 2026). Do not reword it; the counts sentence comes from MEDICARE_COUNTS.
   */
  medicareDisclaimer: `We do not offer every plan available in your area.${countsSentence} Please contact Medicare.gov or 1-800-MEDICARE to get information on all of your options.`,
  governmentDisclaimer:
    'Not connected with or endorsed by the United States government or the federal Medicare program.',
  generalDisclaimer:
    'Insurance products are offered through licensed agents. Product availability, benefits and pricing vary by state and carrier. Nothing on this website is tax, legal or investment advice; please consult a qualified professional about your situation.',
  /** Leave empty unless you offer securities through a broker-dealer. TODO: confirm. */
  securitiesDisclaimer: '',
} as const;

/** "New Jersey, New York, … and Texas" */
export function licensedStatesText(): string {
  const names = SITE.licensedStates.map((s) => s.name);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0] ?? '';
}

/** Years in business, calculated from the founding year so it never goes stale. */
export function yearsInBusiness(now: Date = new Date()): number {
  return now.getFullYear() - SITE.foundedYear;
}
