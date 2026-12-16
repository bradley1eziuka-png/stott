import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { SiteLayout } from "@/components/painting/site-layout";
import { PageHero } from "@/components/painting/page-hero";
import { ServiceArea } from "@/components/painting/service-area";
import { CtaBand } from "@/components/painting/cta-band";
import { SectionHeading } from "@/components/painting/section-heading";
import { BUSINESS_PHONE } from "@/lib/site-config";
import { SERVICE_LIST } from "@/lib/services-data";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/service-areas")({
  head: () =>
    pageHead({
      title: "Service Area: Michigan City, IN & Nearby | Stotts Extravagant Painting",
      description:
        "Stotts Extravagant Painting is based in Trail Creek, IN and serves Michigan City, LaPorte and Porter Counties, Michiana Shores, New Buffalo, and Grand Beach.",
      path: "/service-areas",
      jsonLd: breadcrumbJsonLd([
        ["Home", "/"],
        ["Service Areas", "/service-areas"],
      ]),
    }),
  component: ServiceAreas,
});

// Facts here come only from the owner-confirmed service area list in
// site.config.json. Do not add towns, neighborhoods, or local project claims
// until the owner confirms them.
const FAQS = [
  {
    q: "Where is Stotts Extravagant Painting based?",
    a: "We're based in Trail Creek, Indiana, just outside Michigan City.",
  },
  {
    q: "Do you paint homes in Michigan City, IN?",
    a: "Yes. Michigan City is our main market. We handle interior painting, exterior painting, fence and deck staining, drywall repair, and power washing for homeowners there.",
  },
  {
    q: "Do you work in Michigan?",
    a: "Yes, in New Buffalo and Grand Beach, Michigan.",
  },
  {
    q: "How do I find out if you serve my address?",
    a: `Call ${BUSINESS_PHONE} or send us your address with an estimate request. If you're outside our usual area, we'll tell you.`,
  },
];

function ServiceAreas() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Service area" title="Painters Serving Michigan City, Trail Creek & Nearby">
        <p>
          Stotts Extravagant Painting is a family-owned painting contractor based in Trail Creek,
          Indiana. Here is where we work and what we do there.
        </p>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="What we do"
              title="The same services across our service area"
              description="Wherever you are in our service area, these are the projects we take on for homeowners."
            />
          </div>
          <ul className="lg:col-span-7">
            {SERVICE_LIST.map((s) => (
              <li
                key={s.key}
                className="border-t border-border first:border-t-2 first:border-primary"
              >
                <a
                  href={s.path}
                  className="group flex items-start justify-between gap-4 py-5 hover:text-accent"
                >
                  <span>
                    <span className="block t-card font-display font-extrabold uppercase text-primary group-hover:text-accent">
                      {s.title}
                    </span>
                    <span className="mt-1.5 block text-[0.97rem] leading-[1.65] text-muted-foreground">
                      {s.includes.slice(0, 3).join(" · ")}
                    </span>
                  </span>
                  <ArrowRight className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceArea showLink={false} />

      <section className="section-pad bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Common questions" title="Is your home in our service area?" />
          </div>
          <dl className="lg:col-span-7">
            {FAQS.map((f) => (
              <div key={f.q} className="border-b-2 border-primary/15 py-5 first:pt-0">
                <dt className="font-display text-[1.3rem] font-extrabold uppercase leading-tight text-primary sm:text-[1.5rem]">
                  {f.q}
                </dt>
                <dd className="mt-2 text-[1.02rem] leading-[1.75] text-muted-foreground">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
