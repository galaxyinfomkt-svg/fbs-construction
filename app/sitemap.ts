import type { MetadataRoute } from 'next';
import { site, services, remodelingServices, cities } from '@/lib/site';
import { writtenOnlyServices } from '@/lib/all-services';
import { cityServicePairs } from '@/lib/local-written';
import { jobs } from '@/lib/jobs';
import { blogPosts } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-06-16');
  // Home was rewritten for the Home Additions & Remodeling repositioning.
  const homeModified = new Date('2026-11-19');

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: homeModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/services`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${site.url}/service-areas`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${site.url}/about`, lastModified, changeFrequency: 'yearly', priority: 0.7 },
    // /gallery and /portfolio were merged into /projects on 17/12/2026 (301s in next.config).
    { url: `${site.url}/projects`, lastModified: new Date('2026-12-17'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${site.url}/blog`, lastModified: homeModified, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${site.url}/contact`, lastModified, changeFrequency: 'yearly', priority: 0.8 },
    { url: `${site.url}/privacy`, lastModified: new Date('2026-12-14'), changeFrequency: 'yearly', priority: 0.2 },
    { url: `${site.url}/terms`, lastModified: new Date('2026-12-14'), changeFrequency: 'yearly', priority: 0.2 },
    { url: `${site.url}/sms-terms`, lastModified: new Date('2026-12-14'), changeFrequency: 'yearly', priority: 0.2 },
  ];

  // One page per job (old projects and the former portfolio jobs, merged 17/12/2026).
  const projectRoutes: MetadataRoute.Sitemap = jobs.map((j) => ({
    url: `${site.url}/projects/${j.slug}`,
    lastModified: new Date('2026-12-17'),
    changeFrequency: 'yearly' as const,
    priority: j.recent ? 0.7 : 0.6,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // The eight Additions & Remodeling pages — the repositioning the whole site
  // is built around, so they carry the higher priority.
  const remodelingRoutes: MetadataRoute.Sitemap = remodelingServices.map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    lastModified: s.mainPageOnly ? new Date('2026-12-31') : homeModified,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  // City landing pages are back as of 20/11/2026 — one per town, each with its
  // own local content rather than the same page with the name swapped.
  const cityRoutes: MetadataRoute.Sitemap = cities.map((c) => ({
    url: `${site.url}/service-areas/${c.slug}`,
    lastModified: homeModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const writtenOnly = new Set(writtenOnlyServices.map((s) => s.slug));
  const cityServiceRoutes: MetadataRoute.Sitemap = cityServicePairs().map(({ city, slug }) => ({
    url: `${site.url}/service-areas/${city}/${slug}`,
    lastModified: writtenOnly.has(slug) ? new Date('2026-12-31') : homeModified,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...remodelingRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...blogRoutes,
    ...cityRoutes,
    ...cityServiceRoutes,
  ];
}
