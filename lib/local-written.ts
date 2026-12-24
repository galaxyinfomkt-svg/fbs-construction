/* ═══════════════════════════════════════════════════════════════
   WRITTEN LOCAL COPY (fase 2, 22/12/2026)
   Some city and city + service pages have their own text, written
   for that page only and kept as data, one JSON file per page:
     data/local/_hub/<city>.json          -> /service-areas/<city>
     data/local/<service>/<city>.json     -> /service-areas/<city>/<service>
   A page with a file renders it (components/local/LocalBody.tsx).
   A page without one keeps the generated copy from local-copy.ts.
   Facts come only from the town sheet (US Census ACS, MassGIS, MHC,
   NOAA, USGS, 780 CMR) and from what the site already says about FBS.
   ═══════════════════════════════════════════════════════════════ */

import fs from 'node:fs';
import path from 'node:path';

export type WrittenSection = { heading: string; paragraphs: string[] };
export type WrittenFaq = { question: string; answer: string };

export type WrittenPage = {
  meta: string;
  answer: string;
  sections: WrittenSection[];
  faqs: WrittenFaq[];
  sources: string;
};

const ROOT = path.join(process.cwd(), 'data', 'local');

function read(file: string): WrittenPage | null {
  try {
    const raw = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const doc = JSON.parse(raw) as WrittenPage;
    if (!doc || !doc.answer || !Array.isArray(doc.sections)) return null;
    return { ...doc, faqs: doc.faqs ?? [], sources: doc.sources ?? '' };
  } catch {
    return null;
  }
}

/** Written text for /service-areas/<city>, or null. */
export function getWrittenCity(citySlug: string): WrittenPage | null {
  if (!/^[a-z0-9-]+$/.test(citySlug)) return null;
  return read(path.join('_hub', `${citySlug}.json`));
}

/** Written text for /service-areas/<city>/<service>, or null. */
export function getWrittenCityService(citySlug: string, serviceSlug: string): WrittenPage | null {
  if (!/^[a-z0-9-]+$/.test(citySlug) || !/^[a-z0-9-]+$/.test(serviceSlug)) return null;
  return read(path.join(serviceSlug, `${citySlug}.json`));
}

/** Written text for /projects/<slug> (data/local/_projects/<slug>.json), or null. */
export function getWrittenProject(slug: string): WrittenPage | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return read(path.join('_projects', `${slug}.json`));
}

/** Written text for /services/<slug> (data/local/_services/<slug>.json), or null. */
export function getWrittenService(slug: string): WrittenPage | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return read(path.join('_services', `${slug}.json`));
}
