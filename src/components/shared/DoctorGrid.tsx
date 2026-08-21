import Image from "next/image";
import Link from "next/link";

import { doctors, getLocation } from "@/config/content";

export function DoctorGrid({
  limit,
  headingLevel = 3,
}: {
  limit?: number;
  headingLevel?: 2 | 3;
}) {
  const visibleDoctors = limit ? doctors.slice(0, limit) : doctors;
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div className="border-t border-line">
      {visibleDoctors.map((doctor) => {
        const location = getLocation(doctor.locationSlug);

        return (
          <article key={doctor.slug} className="border-b border-line">
            <Link
              href={`/doctors/${doctor.slug}`}
              className="group grid gap-6 py-7 focus-visible:outline-offset-4 sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-center md:gap-10 md:py-9"
            >
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius)] bg-mineral sm:aspect-square"
              >
                <Image
                  src={doctor.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 160px"
                  className="object-cover transition-transform duration-[var(--duration-normal)] ease-[var(--ease-out)] group-hover:scale-[1.02]"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-evergreen">{doctor.specialty}</p>
                <Heading className="mt-2 text-3xl font-medium tracking-[-0.04em] md:text-4xl">
                  {doctor.name}, {doctor.credentials}
                </Heading>
                <p className="mt-3 max-w-2xl leading-7 text-ink-muted">{doctor.bio}</p>
                <p className="mt-4 text-sm leading-6 text-ink-subtle">
                  {doctor.languages.join(", ")}{location ? ` | ${location.name}` : ""}
                </p>
              </div>
              <span aria-hidden="true" className="hidden text-2xl text-evergreen transition-transform group-hover:translate-x-1 sm:block">→</span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
