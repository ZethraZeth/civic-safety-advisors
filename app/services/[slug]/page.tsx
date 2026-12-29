import { Button } from "@/components/ui/Button";
import { BOOKING_URL, pageTitle } from "@/lib/site";
import { Card } from "@/components/ui/Card";
import { services, getServiceBySlug, getRelatedServices } from "@/lib/services";
import { locationSummaries } from "@/lib/locations";
import Link from "next/link";
import * as Icons from "lucide-react";
import { notFound } from "next/navigation";
import { JsonLd, serviceLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { AssessmentOptions } from "@/components/services/AssessmentOptions";
import { RichText } from "@/components/ui/RichText";

// Only the pages built at deploy time exist. Any other address gets the static 404 page, never a per-request render.
export const dynamicParams = false;

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);

  if (!service) return {};

  return {
    title: pageTitle(service.metaTitle ?? service.title),
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(params.slug);
  const IconComponent =
    Icons[service.icon as keyof typeof Icons] || Icons.FileText;

  return (
    <main>
      <JsonLd data={[serviceLd(service), breadcrumbLd([{ name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }])]} />
      {/* Hero Section */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-brass-500/10 text-brass-600">
                {/* @ts-ignore */}
                <IconComponent className="h-8 w-8" />
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
                {service.title}
              </h1>
              <p className="mt-3 text-lg leading-8 text-slate-700">{service.answer ?? service.shortDescription}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview, or the page's own sections */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {service.sections ? (
            <div className="space-y-12">
              {service.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-2xl font-bold tracking-tight text-ink-900">{section.heading}</h2>
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className="mt-4 text-base leading-7 text-slate-600"><RichText text={p} /></p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-5 space-y-2">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <Icons.Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-brass-600" />
                          <span className="text-base text-slate-700">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold tracking-tight text-ink-900">Overview</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">{service.fullDescription}</p>
            </>
          )}
        </div>
      </section>

      {service.slug === "threat-vulnerability-assessment" && <AssessmentOptions />}

      {/* What's Included */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900">
              What's Included
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Our {service.title.toLowerCase()} service includes the following
              deliverables:
            </p>

            <ul className="mt-6 space-y-3">
              {service.deliverables.map((deliverable, idx) => (
                <li key={idx} className="flex gap-3">
                  <Icons.CheckCircle2 className="h-6 w-6 flex-shrink-0 text-brass-600" />
                  <span className="text-base text-slate-700">{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink-900">Our Process</h2>
          <p className="mt-2 text-base text-slate-600">
            How the work runs:
          </p>

          <div className="mt-8 space-y-6">
            {service.process.map((step, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brass-500 text-white font-bold">
                    {idx + 1}
                  </div>
                </div>
                <div className="pt-1">
                  <p className="text-base text-slate-700">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where We Work */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900">
              Available in Connecticut, New York, Massachusetts, and Rhode Island
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              We provide {service.title.toLowerCase()} on site to organizations in Connecticut, New York, Massachusetts, and Rhode Island.
            </p>
            <div className="mt-8">
              <p className="text-sm font-semibold text-ink-900 mb-4">
                Learn more about our work in each state:
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {locationSummaries.map((location) => (
                  <Link
                    key={location.slug}
                    href={`/locations/${location.slug}`}
                    className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-ink-900 hover:border-brass-500 hover:text-brass-600 transition"
                  >
                    <Icons.MapPin className="h-5 w-5 text-brass-600 flex-shrink-0" />
                    <span>Public Safety Consulting in {location.name}</span>
                  </Link>
                ))}
              </div>
              <p className="mt-6 text-sm text-slate-600">
                Outside those four states we work remotely: desk-based assessments, policy reviews, and training development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section>
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900">
              Related Services
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Often paired with {service.title.toLowerCase()}:
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((relatedService) => {
                const RelatedIcon =
                  Icons[relatedService.icon as keyof typeof Icons] || Icons.FileText;

                return (
                  <Link key={relatedService.slug} href={`/services/${relatedService.slug}`}>
                    <Card hover className="h-full">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0">
                          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-brass-500/10 text-brass-600">
                            {/* @ts-ignore */}
                            <RelatedIcon className="h-5 w-5" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-ink-900">
                            {relatedService.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-600">
                            {relatedService.shortDescription}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="rounded-2xl bg-ink-900 px-6 py-12 text-center sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Request This Service
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
            Tell us about your building and we will tell you where we would start. The first
            30-minute call is free.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <Button
              href={BOOKING_URL}
              variant="primary"
              className="bg-brass-500 hover:bg-brass-600 focus:ring-brass-500"
            >
              Schedule a Consultation
            </Button>
            <Button
              href="/services"
              variant="secondary"
              className="border-white text-white hover:bg-white hover:text-ink-900"
            >
              View All Services
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
