/* ═══════════════════════════════════════════════════════════════
   OUR WORK: one list of jobs, one page per job (/projects/<slug>).

   Merged on 17/12/2026 from the old /projects case studies and the
   /portfolio jobs (Bee Pro Hub media, 16/12/2026); /gallery and
   /portfolio now 301 here. Photo choices follow the photo audit of
   17/12 (clientes-feed/fbs/AUDITORIA-FOTOS.md), checked by eye:
   - before/after pairs only where both photos show the same spot;
   - the best finished photos first;
   - no repeated or near-identical shots, no blurry or cluttered ones.
   The old "groton-home-renovation" portfolio job showed the same
   house and the same addition as "second-story-addition-over-garage",
   so it was folded into that page.
   ═══════════════════════════════════════════════════════════════ */

import { portfolio, type PortfolioJob } from './portfolio';
import { projects, type Project } from './projects';

export type JobPhoto = { src: string; alt: string };
export type JobPair = { label: string; before: JobPhoto; after: JobPhoto };

export type Job = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  /** Town ("Groton, MA") or area for the older jobs. */
  place: string;
  service: string;
  cover: JobPhoto;
  pairs: JobPair[];
  /** Every other photo, best first. Never repeats the cover or a pair. */
  photos: JobPhoto[];
  brief?: string;
  work: string[];
  specs: { label: string; value: string }[];
  outcome?: string;
  /** Recent jobs (photos from the 2026 job sites) are listed first. */
  recent: boolean;
  /** Silent walkthrough clip from the job site. */
  video?: string;
};

type Pick = { cover: number; pairs?: [number, number, string][]; rest: number[] };

const strip = (p: { src: string; alt: string }): JobPhoto => ({ src: p.src, alt: p.alt });

function fromPortfolio(slug: string, pick: Pick): Job {
  const j = portfolio.find((x) => x.slug === slug) as PortfolioJob;
  const at = (n: number) => strip(j.photos[n - 1]);
  return {
    slug: j.slug,
    title: j.title,
    summary: j.summary,
    category: j.category,
    place: `${j.city}, MA`,
    service: j.service,
    cover: at(pick.cover),
    pairs: (pick.pairs ?? []).map(([b, a, label]) => ({ label, before: at(b), after: at(a) })),
    photos: pick.rest.map(at),
    work: j.scope,
    specs: [
      { label: 'Location', value: `${j.city}, MA` },
      { label: 'Type of work', value: j.category },
    ],
    recent: true,
  };
}

function fromProject(p: Project, pick?: Pick & { extra?: JobPhoto[]; place?: string }): Job {
  const at = (n: number) => strip(p.photos[n - 1]);
  const cover = pick ? at(pick.cover) : strip(p.photos[0]);
  // Older jobs: keep every photo once (some were listed twice under two names).
  const seen = new Set<string>([cover.src]);
  const rest = (pick ? pick.rest.map(at) : p.photos.slice(1).map(strip)).filter((ph) => {
    if (seen.has(ph.src)) return false;
    seen.add(ph.src);
    return true;
  });
  return {
    slug: p.slug,
    title: p.title,
    summary: p.summary,
    category: p.category,
    place: pick?.place ?? p.area,
    service: p.service,
    cover,
    pairs: (pick?.pairs ?? []).map(([b, a, label]) => ({ label, before: at(b), after: at(a) })),
    photos: [...(pick?.extra ?? []), ...rest],
    brief: p.brief,
    work: p.work,
    specs: p.specs,
    outcome: p.outcome,
    recent: Boolean(pick),
  };
}

const project = (slug: string) => projects.find((p) => p.slug === slug) as Project;
const grotonHome = portfolio.find((x) => x.slug === 'groton-home-renovation') as PortfolioJob;

/* Groton portfolio photos 09-29 (17/12) show the same addition. The ones
   below are new views; the rest repeat photos already on the page
   (checked by image hash and by eye on 21/12). */
function withGrotonExtras(job: Job): Job {
  const g = (ns: number[]) => ns.map((n) => strip(grotonHome.photos[n - 1]));
  const finishedOnPage = 8; // Groton 04 + project 9-15
  const all = [
    ...job.photos.slice(0, finishedOnPage),
    ...g([19, 27, 18, 23, 25, 28]),
    ...job.photos.slice(finishedOnPage),
    ...g([15, 16]),
  ];
  const seen = new Set<string>([job.cover.src, ...job.pairs.flatMap((p) => [p.before.src, p.after.src])]);
  job.photos = all.filter((ph) => (seen.has(ph.src) ? false : (seen.add(ph.src), true)));
  job.video = grotonHome.video;
  return job;
}

export const jobs: Job[] = [
  // ── Recent jobs, the ones with real before/after pairs first ──
  fromPortfolio('groton-siding-windows-deck-and-front-porch', {
    cover: 9,
    pairs: [
      [4, 11, 'Back of the house'],
      [1, 12, 'Rear deck'],
      [6, 17, 'Front portico'],
    ],
    // 10 is the same front as 9; 16 (garage) belongs to the addition page.
    rest: [13, 15, 18, 14, 21, 5, 7, 8, 22, 23, 2, 3, 19],
    // 20 is the same front as 9.
  }),
  withGrotonExtras(fromProject(project('second-story-addition-over-garage'), {
    cover: 7,
    pairs: [
      [3, 8, 'Front of the addition'],
      [2, 6, 'Side gable'],
    ],
    extra: [strip(grotonHome.photos[3])],
    rest: [9, 10, 11, 12, 13, 14, 15, 1, 4, 5],
    place: 'Groton, MA',
  })),
  fromPortfolio('north-andover-deck-renovation', {
    cover: 4,
    pairs: [
      [1, 5, 'The deck'],
      [2, 8, 'The steps'],
    ],
    rest: [6, 7, 9, 3, 10],
  }),
  fromPortfolio('pepperell-sun-room-siding-and-windows', {
    cover: 13,
    pairs: [
      [7, 11, 'Sun room from the deck'],
      [6, 12, 'Back of the house'],
    ],
    // 9 has bags and boxes in the room; 4 repeats 3.
    rest: [10, 18, 16, 19, 8, 1, 2, 3, 5],
    // 14, 15 and 20 are cluttered; 17 repeats 18.
  }),
  fromPortfolio('billerica-siding-renovation', {
    cover: 7,
    pairs: [
      [4, 12, 'Back porch'],
      [15, 22, 'The shed'],
    ],
    // 14 repeats 13.
    rest: [8, 17, 21, 20, 19, 18, 23, 5, 6, 9, 10, 11, 3, 1, 2, 16, 13],
  }),
  fromPortfolio('windham-barn-siding-renovation', { cover: 1, rest: [4, 5, 3, 7] }),
  fromPortfolio('foxboro-new-construction-hardie-board-siding', { cover: 1, rest: [3, 4, 5] }),
  fromPortfolio('brockton-new-construction-siding', { cover: 1, rest: [2, 3, 4] }),
  fromPortfolio('foxboro-new-construction-vinyl-siding', { cover: 1, rest: [2, 3, 4, 5] }),

  // ── Earlier jobs (photos from before 2026) ──
  ...projects.filter((p) => p.slug !== 'second-story-addition-over-garage').map((p) => {
    const job = fromProject(p);
    // The board-and-batten photo has its own page; don't show it twice.
    if (p.slug === 'gray-siding-full-exterior-renovation') {
      job.photos = job.photos.filter((ph) => !ph.src.includes('project-board-batten'));
    }
    // about-deck-white.webp is the same picture as project-deck-white.webp.
    job.photos = job.photos.filter((ph) => !ph.src.includes('about-deck-white'));
    return job;
  }),
];

const bySlug = new Map(jobs.map((j) => [j.slug, j]));

export function getJobBySlug(slug: string): Job | undefined {
  return bySlug.get(slug);
}

export function photoCount(j: Job): number {
  return 1 + j.pairs.length * 2 + j.photos.length;
}
