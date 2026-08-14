import { Clock3, Mail, MapPin, Phone, User } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company } from "@/lib/data";
import { formatPhoneHref } from "@/lib/utils";

export function Contact({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <Section id="contact" tone="white">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          {showHeading ? (
            <SectionHeading
              eyebrow="Contact"
              title="Let's Talk About Your Project"
              description="Share a little context and we will follow up with next steps, questions, and a clear path forward."
            />
          ) : (
            <h2 className="font-display text-3xl font-semibold text-ink">
              Direct inquiries
            </h2>
          )}
          <ul className="mt-8 space-y-5">
            <li className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ice text-navy">
                <User className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-muted">Founder</p>
                <p className="font-semibold text-ink">{company.founder}</p>
                <p className="text-sm text-muted">{company.legalName}</p>
              </div>
            </li>
            {company.phone ? (
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ice text-navy">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted">Phone</p>
                  <a
                    href={formatPhoneHref(company.phone)}
                    className="font-semibold text-ink hover:text-navy-600"
                  >
                    {company.phone}
                  </a>
                </div>
              </li>
            ) : null}
            <li className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ice text-navy">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-muted">Email</p>
                <a
                  href={`mailto:${company.email}`}
                  className="font-semibold text-ink hover:text-navy-600"
                >
                  {company.email}
                </a>
                <a
                  href={`mailto:${company.founderEmail}`}
                  className="mt-1 block text-sm font-medium text-navy-600 hover:text-navy"
                >
                  {company.founderEmail}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ice text-navy">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-muted">Office Address</p>
                <p className="font-semibold text-ink">{company.address}</p>
                <a
                  href={company.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-sm font-medium text-navy-600 hover:text-navy"
                >
                  View Degloor on Google Maps
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ice text-navy">
                <Clock3 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-muted">Business Hours</p>
                <p className="font-semibold text-ink">{company.hours}</p>
              </div>
            </li>
          </ul>
          <div className="mt-8">
            <SocialLinks />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
