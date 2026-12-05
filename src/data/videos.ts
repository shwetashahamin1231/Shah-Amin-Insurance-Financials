/**
 * ════════════════════════════════════════════════════════════════════
 *  VIDEOS — the "Watch & learn" section on the home page.
 * ════════════════════════════════════════════════════════════════════
 *  Each video is an English YouTube Short with a Hindi version. The video
 *  ID is the last part of its YouTube link:
 *    https://www.youtube.com/shorts/5jCKP0v4UrU  →  id: '5jCKP0v4UrU'
 *
 *  The preview picture is a frame from the video, saved in
 *  src/assets/videos/ (720×1280, vertical). The video itself only loads
 *  from YouTube when a visitor presses play.
 *
 *  `onSite: false` keeps a video off the website (it stays on YouTube).
 *  Medicare videos stay off until the FMO has approved them, and only
 *  official, approved Medicare marketing material may be shown.
 *
 *  The channel link lives in src/config/site.ts (SITE.youtubeUrl).
 * ════════════════════════════════════════════════════════════════════
 */
import type { ImageMetadata } from 'astro';
import lifeInsurance from '../assets/videos/life-insurance.jpg';
import annuity from '../assets/videos/annuity.jpg';
import medicare from '../assets/videos/medicare.jpg';

export interface Video {
  /** English YouTube video ID. */
  id: string;
  /** Hindi version's YouTube video ID. */
  hindiId?: string;
  title: string;
  /** One sentence on what the video covers. */
  summary: string;
  /** Rounded length shown on the play button, e.g. "1 min". */
  length: string;
  poster: ImageMetadata;
  /** Disclaimers that belong with this video (shown under the section). */
  disclaimer?: string;
  onSite: boolean;
}

export const VIDEOS: Video[] = [
  {
    id: '5jCKP0v4UrU',
    hindiId: 'zhkydYT-zZU',
    title: 'Life insurance: term or permanent?',
    summary: 'Raj and Meena just became grandparents. What does each kind of coverage do, and which needs does it fit?',
    length: '1 min',
    poster: lifeInsurance,
    onSite: true,
  },
  {
    id: '71Z-MkPBdUE',
    hindiId: 's0pFlGF8S_4',
    title: 'How an annuity works',
    summary: 'Paying in, tax-deferred growth, lifetime income, fixed and fixed indexed annuities, and surrender charges.',
    length: '1 min',
    poster: annuity,
    disclaimer: 'Annuities are not FDIC-insured; guarantees depend on the claims-paying ability of the issuing insurance company.',
    onSite: true,
  },
  {
    id: 'E22G6pBFHxI',
    hindiId: 'bt8i2yqsrw0',
    title: 'The four parts of Medicare',
    summary: 'Turning 65? What Medicare Parts A, B, C and D cover, and the two paths: Original Medicare or Medicare Advantage.',
    length: '1 min',
    poster: medicare,
    // Waiting for FMO approval (client decision, Dec 2026). Set to true once approved.
    onSite: false,
  },
];

/** Link to a video on YouTube (used for the Hindi versions). */
export const youtubeShortUrl = (id: string) => `https://www.youtube.com/shorts/${id}`;
