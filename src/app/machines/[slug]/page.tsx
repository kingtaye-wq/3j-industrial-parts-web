import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND } from "@/data/catalog";
import { TOUR_STOPS, getTourStopBySlug } from "@/data/tour";
import MachinePageActions from "@/components/MachinePageActions";
import QuoteRequestForm from "@/components/QuoteRequestForm";

export async function generateStaticParams() {
  return TOUR_STOPS.map((stop) => ({ slug: stop.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const machine = getTourStopBySlug(slug);
  if (!machine) {
    return {
      title: "Machine Not Found",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${machine.title} Parts, Service & Support`,
    description: machine.fullRecordOverview,
    robots: { index: false, follow: false },
  };
}

export default async function MachineDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const machine = getTourStopBySlug(slug);
  if (!machine) notFound();

  return (
    <div className="bg-[#000000] text-white min-h-screen">
      {/* Breadcrumb & Hero */}
      <section className="border-b border-[#262626] bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#999999]">
            <Link href="/" className="text-[#5ADCC8] hover:underline">
              ← Back to Factory Tour
            </Link>
            <span>
              {BRAND.legalName} · Independent Service Provider (Nominative Support)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono uppercase tracking-widest text-[#5ADCC8] font-bold">
                {machine.eyebrow} · Serial Prefix {machine.typicalSerialPrefix}
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
                {machine.fullRecordHeadline}
              </h1>
              <p className="text-sm sm:text-base text-[#CCCCCC] leading-relaxed">
                {machine.fullRecordOverview}
              </p>

              <MachinePageActions
                platformId={machine.platformId}
                shortName={machine.shortName}
              />

              {machine.copyCaveat && (
                <p className="text-xs font-mono text-[#999999] border-l-2 border-[#383838] pl-3">
                  {machine.copyCaveat}
                </p>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-[#262626] bg-[#000000]">
                <Image
                  src={machine.heroStill}
                  alt={machine.heroAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Highlights + Visual Gallery (Detail 4:3 + Working 16:9) */}
      <section className="border-b border-[#262626] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[#5ADCC8] font-bold">
              Platform Scope &amp; Diagnostics
            </p>
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-white">
              What 3J Supports on {machine.shortName}
            </h2>
            <ul className="space-y-3 text-sm text-[#CCCCCC]">
              {machine.architectureHighlights.map((item) => (
                <li
                  key={item}
                  className="p-3.5 rounded-lg bg-[#0A0A0A] border border-[#262626] flex items-start gap-3"
                >
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#5ADCC8] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden border border-[#262626] bg-[#0A0A0A]">
              <div className="relative aspect-[4/3]">
                <Image
                  src={machine.detailStill}
                  alt={machine.detailAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="p-3 text-xs font-mono text-[#CCCCCC]">
                {machine.detailAlt}
              </p>
            </div>
            <div className="rounded-xl overflow-hidden border border-[#262626] bg-[#0A0A0A]">
              <div className="relative aspect-video">
                <Image
                  src={machine.workingStill}
                  alt={machine.workingAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="p-3 text-xs font-mono text-[#CCCCCC]">
                {machine.workingAlt}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Part Families + Services */}
      <section className="border-b border-[#262626] bg-[#0A0A0A] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#5ADCC8] font-bold">
              Serial-Verified Spare Parts
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
              {machine.shortName} Part Families
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {machine.partFamiliesDetailed.map((family) => (
              <div
                key={family.name}
                className="rounded-xl bg-[#000000] border border-[#262626] overflow-hidden"
              >
                <div className="relative aspect-square bg-[#050505]">
                  <Image
                    src={family.partImage}
                    alt={family.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <h3 className="text-sm font-bold text-white">{family.name}</h3>
                  <p className="text-xs text-[#999999]">{family.notes}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {machine.supportedServices.map((svc) => (
              <span
                key={svc}
                className="px-3 py-1.5 rounded bg-[#000000] border border-[#262626] text-xs font-mono text-[#5ADCC8]"
              >
                {svc}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-filled Quote Form */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteRequestForm
            defaultPlatform={machine.platformId}
            heading={`Request ${machine.shortName} Parts or Field Service`}
            subheading={`Pre-selected for ${machine.title}. Enter your unit serial number (${machine.typicalSerialPrefix}…) for 24-hour estimate turnaround.`}
          />
        </div>
      </section>
    </div>
  );
}
