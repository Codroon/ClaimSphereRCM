import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Code, FileText, ShieldCheck, RefreshCw, RotateCcw, BadgeCheck, Search,
  ArrowLeft,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceHeroForm from "@/components/ServiceHeroForm";
import { MetricsBand, SplitSection, OfferGrid, CheckList, FaqList, CtaBand } from "@/components/detail/Sections";
import { services } from "@/data/services";
import { serviceContent, serviceHero } from "@/data/service-content";
import { serviceImage } from "@/lib/images";
import { SITE_URL } from "@/lib/site";

const iconMap = { Code, FileText, ShieldCheck, RefreshCw, RotateCcw, BadgeCheck, Search };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  const content = serviceContent[slug] || {};
  return {
    title: `${service.title} — Healthcare RCM Services`,
    description: content.heroSubtitle || service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | ClaimSphere RCM`,
      description: content.heroSubtitle || service.description,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const content = serviceContent[slug] || {};
  const Icon = iconMap[service.icon] || FileText;
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const hero = serviceHero[slug] || {
    badge: service.title,
    headline: service.title,
    accent: "",
    intro: content.heroSubtitle || service.description,
    formTitle: "Get a Free Assessment",
    formSubtitle: "Tell us about your practice and we will be in touch.",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: content.heroSubtitle || service.longDescription,
    serviceType: service.title,
    provider: { "@type": "Organization", name: "ClaimSphere RCM", url: SITE_URL },
    areaServed: "US",
  };
  const faqSchema = content.faqs?.length && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <Header />

      {/* Hero: copy on the left, lead form on the right (stacks on mobile) */}
      <section className="relative pt-28 pb-14 lg:pb-16 bg-gradient-to-br from-[#003366] via-[#00294d] to-[#001a33] overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`, backgroundSize: "32px 32px" }}></div>
        </div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#008080]/20 rounded-full blur-3xl" aria-hidden="true"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-5 transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" /> All Services
          </Link>
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#50C878]/15 ring-1 ring-[#50C878]/30 px-4 py-2 rounded-full mb-5">
                <Icon className="w-4 h-4 text-[#50C878]" />
                <span className="text-[#6fdc95] text-sm font-semibold">{hero.badge}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[3rem] font-bold text-white leading-[1.12] mb-5">
                {hero.headline}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#50C878] to-[#1fb5a8]">{hero.accent}</span>
              </h1>
              <p className="text-white/75 text-base leading-relaxed max-w-2xl">{hero.intro}</p>
            </div>
            <ServiceHeroForm service={service.title} title={hero.formTitle} subtitle={hero.formSubtitle} />
          </div>
        </div>
      </section>

      <MetricsBand metrics={content.metrics} />

      {content.intro && (
        <SplitSection
          eyebrow="Overview"
          heading={service.title}
          paragraphs={content.intro}
          image={serviceImage(slug, "overview")}
          imageAlt={`${service.title} overview`}
        />
      )}

      <OfferGrid
        eyebrow="What We Deliver"
        heading={`What our ${service.title.toLowerCase()} service includes`}
        items={content.offers}
      />

      <CheckList
        eyebrow="Why ClaimSphere"
        heading="Why providers choose ClaimSphere"
        items={content.whyChoose}
        image={serviceImage(slug, "why")}
        imageAlt="ClaimSphere RCM team"
      />

      <FaqList faqs={content.faqs} />

      <CtaBand
        title={`Ready to strengthen your ${service.title.toLowerCase()}?`}
        text="Get a free, no-obligation assessment of your revenue cycle from our RCM specialists."
      />

      {/* Related */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#003366] mb-8">Explore More Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {others.map((other) => (
              <Link key={other.slug} href={`/services/${other.slug}`} className="group bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300">
                <h3 className="text-lg font-bold text-[#003366] mb-2 group-hover:text-[#008080] transition-colors">{other.shortTitle}</h3>
                <p className="text-gray-600 text-sm line-clamp-2">{other.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
