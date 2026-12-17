"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND, PlatformId } from "@/data/catalog";
import { TOUR_STOPS, TourStopSpec } from "@/data/tour";
import { ensureGsapRegistered, gsap, ScrollTrigger, ScrollToPlugin, useGSAP } from "@/lib/gsap";
import { trackTourEvent } from "@/lib/analytics";

interface FactoryTourSectionProps {
  onBrowseParts: (platformId: PlatformId) => void;
  onRepairMachine: (platformId: PlatformId) => void;
  onBookHealthCheck: (platformId: PlatformId) => void;
}

export default function FactoryTourSection({
  onBrowseParts,
  onRepairMachine,
  onBookHealthCheck,
}: FactoryTourSectionProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pinStageRef = useRef<HTMLDivElement | null>(null);
  const afterTourRef = useRef<HTMLDivElement | null>(null);
  const railButtonsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);
  const bgLayerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const heroLayerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const headingRefs = useRef<Array<HTMLHeadingElement | null>>([]);
  const stRef = useRef<ScrollTrigger | null>(null);
  const labelFractionsRef = useRef<number[]>([0, 0.25, 0.5, 0.75]);
  const targetFractionsRef = useRef<number[]>([0.05, 0.32, 0.58, 0.85]);
  const activeIndexRef = useRef<number>(0);
  const userPausedRef = useRef<boolean[]>([false, false, false, false]);
  const reducedMotionRef = useRef<boolean>(false);

  const [pausedMap, setPausedMap] = useState<Record<number, boolean>>({});
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);

  const syncActiveStopDom = (nextIndex: number, progress: number) => {
    const clamped = Math.max(0, Math.min(TOUR_STOPS.length - 1, nextIndex));
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
    }

    railButtonsRef.current.forEach((btn, idx) => {
      if (!btn) return;
      if (idx === clamped) {
        btn.setAttribute("aria-current", "step");
        btn.dataset.active = "true";
      } else {
        btn.removeAttribute("aria-current");
        btn.dataset.active = "false";
      }
    });

    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      if (reducedMotionRef.current) {
        panel.removeAttribute("inert");
        panel.removeAttribute("aria-hidden");
        return;
      }
      if (idx === clamped) {
        panel.removeAttribute("inert");
        panel.removeAttribute("aria-hidden");
      } else {
        panel.setAttribute("inert", "");
        panel.setAttribute("aria-hidden", "true");
      }
    });

    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (!reducedMotionRef.current && idx === clamped && !userPausedRef.current[idx]) {
        if (vid.paused) {
          vid.play().catch(() => {});
        }
      } else if (!vid.paused) {
        vid.pause();
      }
    });

    if (activeIndexRef.current !== clamped) {
      activeIndexRef.current = clamped;
      const stop = TOUR_STOPS[clamped];
      if (stop) {
        trackTourEvent({
          event: "tour_stop_view",
          stopId: stop.id,
          stopNumber: stop.stopNumber,
          platformId: stop.platformId,
        });
      }
    }
  };

  useGSAP(
    () => {
      ensureGsapRegistered();
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const cond = context.conditions as {
            isDesktop?: boolean;
            isMobile?: boolean;
            reduceMotion?: boolean;
          };

          if (cond?.reduceMotion) {
            reducedMotionRef.current = true;
            setIsReducedMotion(true);
            panelRefs.current.forEach((panel) => {
              if (!panel) return;
              gsap.set(panel, { clearProps: "all", autoAlpha: 1 });
              panel.removeAttribute("inert");
              panel.removeAttribute("aria-hidden");
            });
            videoRefs.current.forEach((vid) => {
              if (vid && !vid.paused) vid.pause();
            });
            return;
          }

          reducedMotionRef.current = false;
          setIsReducedMotion(false);
          const stageEl = pinStageRef.current;
          if (!stageEl) return;

          // Initialize panel visibility: stop 0 visible, 1..3 hidden
          panelRefs.current.forEach((panel, idx) => {
            if (!panel) return;
            gsap.set(panel, { autoAlpha: idx === 0 ? 1 : 0 });
          });

          const getHeaderHeight = () => {
            const hdr = document.querySelector("header");
            return hdr ? Math.round(hdr.getBoundingClientRect().height) : 104;
          };

          const endDistance = cond?.isMobile ? "+=400%" : "+=600%";
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stageEl,
              start: () => `top ${getHeaderHeight()}px`,
              end: endDistance,
              scrub: 0.75,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                const fracs = labelFractionsRef.current;
                let activeIdx = 0;
                for (let i = 0; i < fracs.length; i++) {
                  if (p >= fracs[i] - 0.02) activeIdx = i;
                }
                syncActiveStopDom(activeIdx, p);
              },
            },
          });

          stRef.current = tl.scrollTrigger || null;

          // Build 4 stops sequentially on the single timeline
          TOUR_STOPS.forEach((stop, idx) => {
            const panel = panelRefs.current[idx];
            const bgLayer = bgLayerRefs.current[idx];
            const heroLayer = heroLayerRefs.current[idx];
            if (!panel) return;

            tl.addLabel(stop.labelName);

            if (idx > 0) {
              tl.to(panel, { autoAlpha: 1, duration: 0.35 }, `${stop.labelName}`);
            }

            if (bgLayer) {
              tl.fromTo(
                bgLayer,
                { scale: 1, yPercent: 0 },
                { scale: 1.05, yPercent: -2.5, duration: 1 },
                `${stop.labelName}`
              );
            }

            if (heroLayer) {
              tl.fromTo(
                heroLayer,
                { scale: 1, yPercent: 0 },
                { scale: 1.12, yPercent: -5, duration: 1 },
                `${stop.labelName}`
              );
            }

            if (idx < TOUR_STOPS.length - 1) {
              tl.to(panel, { autoAlpha: 0, duration: 0.35 }, `${stop.labelName}+=0.85`);
            }
          });

          const totalDur = tl.duration() || 1;
          labelFractionsRef.current = TOUR_STOPS.map((stop) => {
            const t = tl.labels[stop.labelName] ?? 0;
            return t / totalDur;
          });
          targetFractionsRef.current = TOUR_STOPS.map((stop, idx) => {
            const t = tl.labels[stop.labelName] ?? 0;
            const settleOffset = idx === 0 ? 0.05 : 0.4;
            return Math.min(0.98, (t + settleOffset) / totalDur);
          });

          syncActiveStopDom(0, 0);
        }
      );

      return () => {
        stRef.current = null;
        mm.revert();
      };
    },
    { scope: rootRef }
  );

  // Fire tour_complete when the post-tour section enters viewport
  useEffect(() => {
    const el = afterTourRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let fired = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!fired && entries.some((entry) => entry.isIntersecting)) {
          fired = true;
          trackTourEvent({ event: "tour_complete" });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleRailClick = (idx: number) => {
    const st = stRef.current;
    const heading = headingRefs.current[idx];

    if (reducedMotionRef.current || !st) {
      if (heading) {
        heading.scrollIntoView({ behavior: "smooth", block: "start" });
        heading.focus({ preventScroll: true });
      }
      return;
    }

    const targetFraction = targetFractionsRef.current[idx] ?? idx / TOUR_STOPS.length;
    const targetY = Math.max(0, Math.round(st.start + targetFraction * (st.end - st.start)));
    window.scrollTo({ top: targetY, behavior: "smooth" });
    setTimeout(() => {
      if (heading) {
        heading.focus({ preventScroll: true });
      }
    }, 550);
  };

  const handleSkipTour = () => {
    trackTourEvent({ event: "tour_skip" });
    const target = afterTourRef.current;
    if (target) {
      target.scrollIntoView({ behavior: reducedMotionRef.current ? "auto" : "smooth" });
    }
  };

  const handleToggleVideo = (idx: number) => {
    const vid = videoRefs.current[idx];
    if (!vid) return;
    if (vid.paused) {
      userPausedRef.current[idx] = false;
      setPausedMap((prev) => ({ ...prev, [idx]: false }));
      vid.play().catch(() => {});
    } else {
      userPausedRef.current[idx] = true;
      setPausedMap((prev) => ({ ...prev, [idx]: true }));
      vid.pause();
    }
  };

  const handleStopGetParts = (stop: TourStopSpec) => {
    trackTourEvent({
      event: "tour_cta_click",
      cta: "get_parts",
      stopId: stop.id,
      platformId: stop.platformId,
    });
    trackTourEvent({
      event: "part_selector_start",
      source: "tour",
      platformId: stop.platformId,
    });
    onBrowseParts(stop.platformId);
  };

  const handleStopRepair = (stop: TourStopSpec) => {
    trackTourEvent({
      event: "tour_cta_click",
      cta: "repair_machine",
      stopId: stop.id,
      platformId: stop.platformId,
    });
    onRepairMachine(stop.platformId);
  };

  const handleStopHealthCheck = (stop: TourStopSpec) => {
    trackTourEvent({
      event: "tour_cta_click",
      cta: "health_check",
      stopId: stop.id,
      platformId: stop.platformId,
    });
    onBookHealthCheck(stop.platformId);
  };

  return (
    <div ref={rootRef} data-testid="factory-tour-root" className="bg-[#000000] text-white">
      {/* PINNED TOUR STAGE (100dvh when pinned; static stacked under reduced-motion/no-JS) */}
      <div
        ref={pinStageRef}
        data-testid="factory-tour-stage"
        className={`relative w-full border-b border-[#262626] bg-[#000000] ${
          isReducedMotion ? "min-h-screen" : "min-h-[calc(100dvh-104px)] md:h-[calc(100dvh-104px)]"
        }`}
      >
        {/* Top Tour Controls Bar (Chapter Rail + Skip Link) */}
        <div className="relative z-30 border-b border-[#262626] bg-[#000000]/90 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Factory Tour Chapters" className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {TOUR_STOPS.map((stop, idx) => (
                <button
                  key={stop.id}
                  ref={(el) => {
                    railButtonsRef.current[idx] = el;
                  }}
                  type="button"
                  data-testid={`tour-rail-btn-${stop.slug}`}
                  data-active={idx === 0 ? "true" : "false"}
                  aria-current={idx === 0 ? "step" : undefined}
                  onClick={() => handleRailClick(idx)}
                  className="px-2.5 py-1.5 rounded text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer bg-[#0A0A0A] border-[#262626] text-[#CCCCCC] hover:border-[#5ADCC8]/60 hover:text-white data-[active=true]:bg-[#5ADCC8] data-[active=true]:text-[#000000] data-[active=true]:border-[#5ADCC8] data-[active=true]:font-bold"
                >
                  <span className="mr-1.5 opacity-75">0{stop.stopNumber}</span>
                  <span>{stop.shortName}</span>
                </button>
              ))}
            </nav>

            <a
              href="#after-factory-tour"
              onClick={(e) => {
                e.preventDefault();
                handleSkipTour();
              }}
              data-testid="skip-tour-link"
              className="text-xs font-mono uppercase tracking-wider text-[#5ADCC8] hover:underline px-2 py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ADCC8]"
            >
              Skip the tour ↓
            </a>
          </div>
          {/* Progress Track */}
          <div className="h-0.5 w-full bg-[#1A1A1A] overflow-hidden">
            <div
              ref={progressFillRef}
              className="h-full w-full bg-[#5ADCC8] origin-left scale-x-0"
            />
          </div>
        </div>

        {/* Stacked Stop Panels */}
        <div
          className={`relative w-full ${
            isReducedMotion
              ? "divide-y divide-[#262626]"
              : "h-[calc(100dvh-162px)] overflow-hidden"
          }`}
        >
          {TOUR_STOPS.map((stop, idx) => (
            <section
              key={stop.id}
              id={stop.id}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              data-testid={`tour-stop-${stop.slug}`}
              className={`${
                isReducedMotion
                  ? "relative py-12"
                  : "absolute inset-0 h-full w-full flex items-center"
              }`}
            >
              {/* Parallax Layer 1: Bay Master Still (slower) */}
              <div
                ref={(el) => {
                  bgLayerRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-25"
              >
                <Image
                  src="/tour/bay-master.webp"
                  alt=""
                  fill
                  sizes="100vw"
                  loading="eager"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/85 to-[#000000]/75" />
              </div>

              {/* Parallax Layer 2: Stop Hero Still (faster) */}
              <div
                ref={(el) => {
                  heroLayerRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-35"
              >
                <Image
                  src={stop.heroStill}
                  alt={stop.heroAlt}
                  fill
                  sizes="100vw"
                  priority={idx === 0}
                  loading="eager"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/70 to-[#000000]/80" />
              </div>

              {/* Foreground Stop Content + Clip */}
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Left: 8-Part Stop Anatomy */}
                  <div className="lg:col-span-7 space-y-3.5">
                    {/* 1. Eyebrow */}
                    <p className="text-xs font-mono uppercase tracking-widest text-[#5ADCC8] font-bold">
                      {stop.eyebrow}
                    </p>

                    {/* 2. H2 */}
                    <h2
                      ref={(el) => {
                        headingRefs.current[idx] = el;
                      }}
                      tabIndex={-1}
                      className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white focus:outline-none"
                    >
                      {stop.title}
                    </h2>

                    {/* 3. Pain -> outcome */}
                    <p className="text-sm sm:text-base font-semibold text-[#5ADCC8] leading-snug">
                      {stop.painOutcome}
                    </p>

                    {/* 4. Description (~40 words) */}
                    <p className="text-sm text-[#CCCCCC] leading-relaxed max-w-2xl">
                      {stop.tourDescription}
                    </p>

                    {/* 5. Proof chips */}
                    <div className="flex flex-wrap gap-2 pt-0.5">
                      {stop.proofChips.map((chip) => (
                        <span
                          key={chip}
                          className="inline-flex items-center px-2.5 py-1 rounded bg-[#0A0A0A]/90 border border-[#262626] text-[11px] font-mono text-[#CCCCCC]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    {/* 6. Parts line */}
                    <p className="text-xs font-mono text-[#999999] leading-relaxed border-l-2 border-[#5ADCC8]/60 pl-3">
                      {stop.partsLine}
                    </p>

                    {/* 7. CTAs + 8. Full Machine Page Link */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => handleStopGetParts(stop)}
                        data-testid={`tour-get-parts-${stop.slug}`}
                        className="px-4 py-2.5 rounded bg-[#5ADCC8] hover:bg-[#49C5B2] text-[#000000] font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Get parts for your {stop.shortName} →
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStopRepair(stop)}
                        data-testid={`tour-repair-${stop.slug}`}
                        className="px-4 py-2.5 rounded bg-[#0A0A0A] hover:bg-[#1A1A1A] text-white border border-[#383838] font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Repair this machine
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStopHealthCheck(stop)}
                        data-testid={`tour-health-check-${stop.slug}`}
                        className="px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#5ADCC8] hover:underline cursor-pointer"
                      >
                        Book a health check
                      </button>
                      <Link
                        href={`/machines/${stop.slug}`}
                        onClick={() =>
                          trackTourEvent({
                            event: "tour_cta_click",
                            cta: "full_page",
                            stopId: stop.id,
                            platformId: stop.platformId,
                          })
                        }
                        data-testid={`tour-full-page-${stop.slug}`}
                        className="px-3 py-2 text-xs font-mono uppercase tracking-wider text-white hover:text-[#5ADCC8] underline underline-offset-4"
                      >
                        Full {stop.shortName} page →
                      </Link>
                    </div>
                  </div>

                  {/* Right: Stop Video Clip (never scroll-scrubbed; poster = clip first frame) */}
                  <div className="lg:col-span-5">
                    <div className="relative rounded-xl overflow-hidden border border-[#262626] bg-[#0A0A0A] shadow-2xl">
                      <div className="aspect-video relative bg-[#000000]">
                        <video
                          ref={(el) => {
                            videoRefs.current[idx] = el;
                          }}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          poster={stop.poster}
                          aria-label={stop.clipLabel}
                          className="w-full h-full object-cover"
                        >
                          <source src={stop.clipMp4} type="video/mp4" />
                        </video>
                      </div>
                      <div className="px-3.5 py-2.5 bg-[#0A0A0A] border-t border-[#262626] flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#CCCCCC]">
                          {stop.clipLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleToggleVideo(idx)}
                          aria-pressed={Boolean(pausedMap[idx])}
                          data-testid={`tour-video-toggle-${stop.slug}`}
                          className="px-2.5 py-1 rounded bg-[#1A1A1A] hover:bg-[#262626] border border-[#383838] text-[11px] font-mono uppercase text-white cursor-pointer"
                        >
                          {pausedMap[idx] || isReducedMotion ? "Play clip" : "Pause clip"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* AFTER THE TOUR: Machine Index Strip + Final Conversion Section */}
      <div id="after-factory-tour" ref={afterTourRef} className="scroll-mt-24">
        {/* Machine Index Strip (4 cards — no-tour path to the same funnels) */}
        <section
          data-testid="machine-index-strip"
          className="bg-[#0A0A0A] border-b border-[#262626] py-12"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#5ADCC8] font-bold">
                  Supported Foundry Platforms
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                  Jump Directly to Any Machine
                </h2>
              </div>
              <p className="text-xs font-mono text-[#999999]">
                Serial-verified parts · Nationwide field service
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TOUR_STOPS.map((stop) => (
                <article
                  key={stop.id}
                  data-testid={`machine-index-card-${stop.slug}`}
                  className="rounded-xl bg-[#000000] border border-[#262626] overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-video bg-[#0A0A0A]">
                    <Image
                      src={stop.heroStill}
                      alt={stop.heroAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#5ADCC8]">
                        0{stop.stopNumber} · {stop.shortName}
                      </span>
                      <h3 className="mt-1 text-base font-extrabold text-white">
                        {stop.title}
                      </h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleStopGetParts(stop)}
                          className="flex-1 px-2.5 py-2 rounded bg-[#5ADCC8] hover:bg-[#49C5B2] text-[#000000] font-bold text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Get parts
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStopRepair(stop)}
                          className="flex-1 px-2.5 py-2 rounded bg-[#1A1A1A] hover:bg-[#262626] text-white border border-[#383838] font-bold text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Repair
                        </button>
                      </div>
                      <Link
                        href={`/machines/${stop.slug}`}
                        className="block text-center text-xs font-mono text-[#5ADCC8] hover:underline pt-1"
                      >
                        Full specs &amp; parts →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Final Conversion Section over end-card wide still */}
        <section
          data-testid="tour-final-conversion"
          className="relative border-b border-[#262626] bg-[#000000] overflow-hidden"
        >
          <div aria-hidden="true" className="absolute inset-0 opacity-35">
            <Image
              src="/tour/end-card.webp"
              alt="3J Industrial Parts aluminum foundry melt-treatment bay"
              fill
              sizes="100vw"
              loading="lazy"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/85 to-[#000000]/75" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <p className="text-xs font-mono uppercase tracking-widest text-[#5ADCC8] font-bold">
              {BRAND.quotePromise} · {BRAND.serialGuarantee}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              Keep your melt shop running.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#CCCCCC] max-w-2xl">
              Need a serial-verified replacement rotor, flux auger calibration, SMARTT PLC diagnostics, or ThermaTest calibration? Talk directly with {BRAND.founder}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onRepairMachine("FDU")}
                className="px-5 py-3 rounded bg-[#5ADCC8] hover:bg-[#49C5B2] text-[#000000] font-bold text-xs sm:text-sm uppercase tracking-wider cursor-pointer"
              >
                Get a quote
              </button>
              <button
                type="button"
                onClick={() => onBrowseParts("FDU")}
                className="px-5 py-3 rounded bg-[#0A0A0A] hover:bg-[#1A1A1A] text-white border border-[#383838] font-bold text-xs sm:text-sm uppercase tracking-wider cursor-pointer"
              >
                Browse parts by machine
              </button>
              <a
                href={BRAND.phoneHref}
                className="px-5 py-3 rounded bg-[#0A0A0A] hover:bg-[#1A1A1A] text-[#5ADCC8] border border-[#5ADCC8]/40 font-mono font-bold text-xs sm:text-sm"
              >
                Call {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
