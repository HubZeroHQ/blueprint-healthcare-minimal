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
    <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {visibleDoctors.map((doctor, index) => {
        const location = getLocation(doctor.locationSlug);

        return (
          <article key={doctor.slug}>
            <Link
              href={`/doctors/${doctor.slug}`}
              className="group block rounded-[var(--radius)] focus-visible:outline-offset-4"
            >
              <div
                className={`relative overflow-hidden rounded-[var(--radius)] bg-mineral ${
                  index % 3 === 1 ? "aspect-[4/3] md:mt-10" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={doctor.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <Heading className="mt-5 text-2xl font-medium tracking-[-0.035em]">
                {doctor.name}, {doctor.credentials}
              </Heading>
              <p className="mt-1 text-evergreen">{doctor.specialty}</p>
              <p className="mt-3 text-sm leading-6 text-ink-muted">
                Languages: {doctor.languages.join(", ")}
              </p>
              {location && (
                <p className="text-sm leading-6 text-ink-muted">
                  {location.name}
                </p>
              )}
            </Link>
          </article>
        );
      })}
    </div>
  );
}
