"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CONSTRUCTION_STAGES } from "@/lib/projectData";
import { getGsap } from "@/lib/gsapClient";
import { useConstructionVideo } from "@/hooks/useConstructionVideo";
import { withBasePath } from "@/lib/paths";

export default function ConstructionJourney() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressRailFillRef = useRef<HTMLDivElement | null>(null);
  const percentTextRef = useRef<HTMLSpanElement | null>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headlineRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const descRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const metaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollTriggerRef = useRef<ReturnType<typeof getGsap>["ScrollTrigger"] | null>(null);
  const triggerInstanceRef = useRef<{ start: number; end: number } | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const {
    videoRef,
    videoSrc,
    loadProgress,
    isVideoReady,
    hasError,
    seekToProgress,
  } = useConstructionVideo({
    src: withBasePath("/videos/construction.mp4"),
    enabled: !reducedMotion,
  });

  // Update visual indicators cleanly via direct DOM mutation (zero React re-render per scroll tick)
  const updateProgressIndicators = useCallback((progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));
    const pct = Math.round(clamped * 100);

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${clamped})`;
    }
    if (progressRailFillRef.current) {
      progressRailFillRef.current.style.transform = `scaleY(${clamped})`;
    }
    if (percentTextRef.current) {
      percentTextRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
    }

    // Highlight nearest active stage dot
    let activeIdx = 0;
    for (let i = 0; i < CONSTRUCTION_STAGES.length; i++) {
      const stage = CONSTRUCTION_STAGES[i];
      const [inStart, , outEnd] = stage.window;
      if (clamped >= inStart - 0.01 && clamped <= outEnd + 0.01) {
        activeIdx = i;
        break;
      }
      if (clamped > outEnd) {
        activeIdx = i;
      }
    }

    dotRefs.current.forEach((dot, idx) => {
      if (!dot) return;
      if (idx === activeIdx) {
        dot.setAttribute("data-active", "true");
        dot.setAttribute("aria-current", "step");
      } else {
        dot.removeAttribute("data-active");
        dot.removeAttribute("aria-current");
      }
    });
  }, []);

  // ScrollTrigger pinning + scrubbed video seeking + strictly disjoint storytelling text timeline
  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const { gsap, ScrollTrigger } = getGsap();
    scrollTriggerRef.current = ScrollTrigger;

    const ctx = gsap.context(() => {
      const videoProxy = { progress: 0 };
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const scrollDistance = isMobile ? "+=440%" : "+=560%";

      // Set initial stage states cleanly: only stage 0 visible at progress 0
      CONSTRUCTION_STAGES.forEach((_, idx) => {
        const stageEl = stageRefs.current[idx];
        const headlineEl = headlineRefs.current[idx];
        const descEl = descRefs.current[idx];
        const metaEl = metaRefs.current[idx];
        if (!stageEl || !headlineEl || !descEl || !metaEl) return;

        if (idx === 0) {
          gsap.set(stageEl, { autoAlpha: 1 });
          gsap.set([metaEl, headlineEl, descEl], { opacity: 1, y: 0 });
        } else {
          gsap.set(stageEl, { autoAlpha: 0 });
          gsap.set(metaEl, { opacity: 0, y: 12 });
          gsap.set(headlineEl, { opacity: 0, y: 26 });
          gsap.set(descEl, { opacity: 0, y: 18 });
        }
      });

      updateProgressIndicators(0);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: scrollDistance,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            triggerInstanceRef.current = { start: self.start, end: self.end };
          },
          onUpdate: (self) => {
            triggerInstanceRef.current = { start: self.start, end: self.end };
          },
        },
      });

      // Keep timeline normalized [0..1] by mapping video proxy across entire duration 1.0
      tl.to(
        videoProxy,
        {
          progress: 1,
          duration: 1,
          ease: "none",
          onUpdate: () => {
            seekToProgress(videoProxy.progress);
            updateProgressIndicators(videoProxy.progress);
          },
        },
        0
      );

      // Synchronize strictly non-overlapping Arabic storytelling stages
      CONSTRUCTION_STAGES.forEach((stage, idx) => {
        const stageEl = stageRefs.current[idx];
        const metaEl = metaRefs.current[idx];
        const headlineEl = headlineRefs.current[idx];
        const descEl = descRefs.current[idx];
        if (!stageEl || !metaEl || !headlineEl || !descEl) return;

        const [inStart, inEnd, outStart, outEnd] = stage.window;
        const isFirst = idx === 0;
        const isLast = idx === CONSTRUCTION_STAGES.length - 1;

        if (!isFirst) {
          const inDur = Math.max(0.015, inEnd - inStart);
          tl.set(stageEl, { autoAlpha: 1 }, inStart);
          tl.fromTo(
            metaEl,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: inDur * 0.72, ease: "power2.out" },
            inStart
          );
          tl.fromTo(
            headlineEl,
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, duration: inDur * 0.85, ease: "power2.out" },
            inStart + inDur * 0.08
          );
          // Description gracefully trails the headline
          tl.fromTo(
            descEl,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: inDur * 0.82, ease: "power2.out" },
            inStart + inDur * 0.34
          );
        }

        if (!isLast) {
          const outDur = Math.max(0.015, outEnd - outStart);
          tl.to(
            [metaEl, headlineEl, descEl],
            {
              opacity: 0,
              y: -14,
              duration: outDur,
              stagger: 0.003,
              ease: "power2.in",
            },
            outStart
          );
          tl.set(stageEl, { autoAlpha: 0 }, outEnd + 0.002);
        }
      });

      // Capture initial scroll bounds
      if (tl.scrollTrigger) {
        triggerInstanceRef.current = {
          start: tl.scrollTrigger.start,
          end: tl.scrollTrigger.end,
        };
      }
    }, section);

    const refreshTimeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      window.clearTimeout(refreshTimeout);
      ctx.revert();
    };
  }, [reducedMotion, seekToProgress, updateProgressIndicators]);

  const handleStageJump = (percent: number) => {
    const bounds = triggerInstanceRef.current;
    if (!bounds) return;
    const targetScroll = bounds.start + (bounds.end - bounds.start) * (percent / 100);
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  // Reduced-motion accessible fallback: clean vertical editorial story with keyframe stills
  if (reducedMotion) {
    return (
      <section
        id="construction"
        className="relative bg-[#070b14] py-24 px-6 md:px-10"
        aria-label="رحلة البناء"
      >
        <div className="mx-auto max-w-6xl space-y-20">
          {CONSTRUCTION_STAGES.map((stage) => (
            <article
              key={stage.id}
              className="grid items-center gap-8 border-b border-white/[0.08] pb-16 md:grid-cols-12"
            >
              <div className="overflow-hidden border border-white/[0.08] md:col-span-7">
                <img
                  src={stage.fallbackImage}
                  alt={stage.headline}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
              </div>
              <div className="space-y-4 md:col-span-5">
                <div className="flex items-center gap-3 text-xs text-[#d4b26c]">
                  <span className="tabular-nums">{stage.index}</span>
                  <span className="h-[1px] w-8 bg-[#d4b26c]/50" />
                  <span className="tabular-nums">{stage.percent}%</span>
                </div>
                <h2 className="font-display text-3xl font-bold text-[#f6f4ef] md:text-4xl">
                  {stage.headline}
                </h2>
                <p className="text-base leading-relaxed text-[#a8b1c0]">
                  {stage.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="construction"
      ref={sectionRef}
      aria-label="رحلة بناء برج أُفق التفاعلية"
      className="relative h-[100svh] w-full overflow-hidden bg-[#070b14]"
    >
      {/* Background Video Stage (Zero autoplay — strictly controlled by GSAP ScrollTrigger) */}
      <div className="absolute inset-0 bg-[#070b14]">
        {/* Persistent poster layer prevents any flash before the first decoded video frame */}
        <img
          src={withBasePath("/images/construction-start.jpg")}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
            isVideoReady && !hasError ? "opacity-0" : "opacity-100"
          }`}
        />

        {!hasError && (
          <video
            ref={videoRef}
            src={videoSrc || undefined}
            poster={withBasePath("/images/construction-start.jpg")}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            aria-label="فيديو تايم لابس تفاعلي يوضح مراحل بناء ناطحة سحاب من أرض فارغة حتى الاكتمال"
            className="gpu-layer relative h-full w-full object-cover object-center"
          />
        )}

        {/* Cinematic dark navy & charcoal gradient scrim for crisp Arabic readability */}
        <div className="story-scrim pointer-events-none absolute inset-0" aria-hidden="true" />
      </div>

      {/* Subtle top-left preload indicator (only visible while Blob preload completes) */}
      {loadProgress < 1 && !hasError && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute top-24 left-6 z-20 flex items-center gap-3 bg-[#070b14]/65 px-3.5 py-2 backdrop-blur-md border border-white/10 md:left-10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#d4b26c] animate-pulse" />
          <span className="text-[11px] text-[#e7d1a1] tabular-nums">
            جاري تجهيز التجربة {Math.round(loadProgress * 100)}%
          </span>
        </div>
      )}

      {/* Synchronized Non-Overlapping Storytelling Headlines */}
      <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-7xl items-end px-6 pb-16 md:px-10 md:pb-24">
        <div className="relative h-56 w-full max-w-2xl sm:h-52 md:h-56">
          {CONSTRUCTION_STAGES.map((stage, idx) => (
            <div
              key={stage.id}
              ref={(el) => {
                stageRefs.current[idx] = el;
              }}
              className="absolute inset-x-0 bottom-0 flex flex-col items-start will-change-[opacity,transform]"
            >
              <div
                ref={(el) => {
                  metaRefs.current[idx] = el;
                }}
                className="mb-4 flex items-center gap-3.5"
              >
                <span className="tabular-nums text-xs font-semibold tracking-[0.18em] text-[#d4b26c]">
                  {stage.index}
                </span>
                <span className="h-[1px] w-10 bg-[#d4b26c]/60" aria-hidden="true" />
                <span className="text-xs font-medium text-[#e7d1a1]/90">
                  {stage.label}
                </span>
                <span className="text-[11px] tabular-nums text-[#a8b1c0]">
                  — {stage.percent}%
                </span>
              </div>

              <h2
                ref={(el) => {
                  headlineRefs.current[idx] = el;
                }}
                className="font-display text-3xl font-bold leading-[1.24] text-[#f6f4ef] drop-shadow-[0_4px_24px_rgba(7,11,20,0.75)] sm:text-4xl md:text-5xl lg:text-[3.6rem]"
              >
                {stage.headline}
              </h2>

              <p
                ref={(el) => {
                  descRefs.current[idx] = el;
                }}
                className="mt-4 max-w-xl text-base font-light leading-[1.85] text-[#e1e5ed] drop-shadow-[0_2px_14px_rgba(7,11,20,0.8)] sm:text-lg"
              >
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Minimalist Architectural Stage Rail (Left side in RTL to balance right-aligned text) */}
      <aside
        aria-label="مؤشر مراحل البناء"
        className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-5 md:flex lg:left-10"
      >
        <span
          ref={percentTextRef}
          className="tabular-nums text-[11px] font-medium tracking-[0.16em] text-[#e7d1a1]"
        >
          00%
        </span>

        <div className="relative flex flex-col items-center gap-5 py-2">
          {/* Background Rail */}
          <span
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[1px] -translate-x-1/2 bg-white/15"
            aria-hidden="true"
          />
          {/* Gold Progress Fill */}
          <div
            ref={progressRailFillRef}
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[1px] origin-top -translate-x-1/2 scale-y-0 bg-[#d4b26c]"
            aria-hidden="true"
          />

          {CONSTRUCTION_STAGES.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              ref={(el) => {
                dotRefs.current[idx] = el;
              }}
              data-active={idx === 0 ? "true" : undefined}
              onClick={() => handleStageJump(stage.percent)}
              title={`${stage.label} (${stage.percent}%)`}
              aria-label={`الانتقال إلى مرحلة ${stage.label} عند ${stage.percent}%`}
              className="group relative z-10 flex h-4 w-4 items-center justify-center cursor-pointer focus:outline-none"
            >
              <span className="h-2 w-2 rounded-full border border-[#d4b26c]/60 bg-[#070b14] transition-all duration-300 group-data-[active=true]:h-2.5 group-data-[active=true]:w-2.5 group-data-[active=true]:border-[#e7d1a1] group-data-[active=true]:bg-[#d4b26c] group-hover:scale-125" />
              <span className="pointer-events-none absolute left-6 whitespace-nowrap bg-[#070b14]/85 px-2.5 py-1 text-[11px] text-[#f6f4ef] opacity-0 backdrop-blur-sm border border-white/10 transition-opacity duration-200 group-hover:opacity-100">
                {stage.label} · {stage.percent}%
              </span>
            </button>
          ))}
        </div>

        <span className="tabular-nums text-[10px] tracking-[0.16em] text-[#a8b1c0]">
          100%
        </span>
      </aside>

      {/* Bottom Hairline Gold Scrub Progress Bar */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/[0.08]"
        aria-hidden="true"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-right scale-x-0 bg-gradient-to-l from-[#e7d1a1] via-[#d4b26c] to-[#9f7e3f]"
        />
      </div>
    </section>
  );
}
