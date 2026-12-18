import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon } from '@phosphor-icons/react/ssr';
import { type Job, photoCount } from '@/lib/jobs';

// One card per job. With a before/after pair the photo is split down the
// middle (before on the left, after on the right) so the change reads at a glance.
export function JobCard({ job, priority = false }: { job: Job; priority?: boolean }) {
  const pair = job.pairs[0];
  return (
    <Link href={`/projects/${job.slug}`} className="group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-paper">
        {pair ? (
          <div className="absolute inset-0 grid grid-cols-2 gap-0.5 bg-white">
            {[pair.before, pair.after].map((p, i) => (
              <div key={p.src} className="relative overflow-hidden">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  priority={priority}
                  sizes="(min-width: 1024px) 200px, (min-width: 640px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span
                  className={`absolute bottom-3 ${i === 0 ? 'left-3 bg-white/90 text-ink' : 'right-3 bg-gold text-ink'} rounded-full px-3 py-1 text-xs font-semibold`}
                >
                  {i === 0 ? 'Before' : 'After'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <Image
            src={job.cover.src}
            alt={job.cover.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        )}
      </div>
      <p className="mt-5 text-sm font-medium text-gold-dark">
        {job.category} · {job.place}
      </p>
      <h3 className="mt-2 text-xl font-semibold leading-snug tracking-[-0.01em] text-ink">{job.title}</h3>
      <p className="mt-2 line-clamp-3 leading-relaxed text-ink-muted">{job.summary}</p>
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink">
        {job.pairs.length ? `${job.pairs.length} before & after · ` : ''}
        {photoCount(job)} {photoCount(job) === 1 ? 'photo' : 'photos'}
        <ArrowRightIcon aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
