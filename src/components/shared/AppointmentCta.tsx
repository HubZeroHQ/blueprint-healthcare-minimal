import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/config/site";
import { cn } from "@/utils/cn";

export function AppointmentCta({
  variant = "standard",
}: {
  variant?: "standard" | "split";
}) {
  return (
    <section className="bg-mineral py-16 md:py-24">
      <Container>
        <div
          className={cn(
            variant === "standard"
              ? "max-w-3xl"
              : "grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20"
          )}
        >
          <div>
            <h2 className="text-balance text-[clamp(2.4rem,5vw,4.6rem)] font-medium leading-none tracking-[-0.055em]">
              Ready when you are.
            </h2>
          </div>
          <div className={cn(variant === "standard" && "mt-5")}>
            <p className="max-w-xl text-lg leading-8 text-ink-muted">
              Choose a starting point, or call our care support team if you are
              not sure which kind of visit to request.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/appointments">Book an appointment</ButtonLink>
              <a
                href={site.contact.phoneHref}
                className="px-1 py-3 font-semibold text-evergreen underline underline-offset-4"
              >
                Call {site.contact.phone}
              </a>
            </div>
            <p className="mt-7 text-sm font-medium text-emergency">
              For a life-threatening emergency, call 911.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
