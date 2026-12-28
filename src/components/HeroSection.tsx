"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { getGsap } from "@/lib/gsapClient";
import { withBasePath } from "@/lib/paths";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLImageElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Subtle architectural entrance choreography
        gsap.from(".hero-reveal", {
          y: 26,
          opacity: 0,
          duration: 1.05,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
        });

        // Subtle depth parallax as user leaves the hero into the construction animation
        if (bgRef.current) {
          gsap.to(bgRef.current, {
            yPercent: 10,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (contentRef.current) {
          gsap.to(contentRef.current, {
            y: -48,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "75% top",
              scrub: true,
            },
          });
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleExploreClick = () => {
    const target = document.getElementById("construction");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#070b14]"
    >
      {/* Full-screen Starting Construction Site Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src={withBasePath("/images/construction-start.jpg")}
          alt="موقع البناء الفارغ لبداية مشروع برج أُفق"
          fetchPriority="high"
          className="gpu-layer h-full w-full scale-[1.01] object-cover object-center brightness-[0.82] contrast-[1.06]"
        />
        <div className="cinema-vignette absolute inset-0" aria-hidden="true" />
      </div>

      {/* Subtle architectural frame lines */}
      <div
        className="pointer-events-none absolute inset-x-6 top-24 bottom-8 hidden border-x border-white/[0.06] lg:inset-x-10 lg:block"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-end px-6 pt-32 pb-16 md:px-10 md:pb-24"
      >
        <div className="max-w-3xl">
          <div className="hero-reveal mb-6 flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[#d4b26c]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.14em] text-[#e7d1a1]/90">
              معلم معماري استثنائي
            </span>
          </div>

          <h1 className="hero-reveal font-display text-4xl font-bold leading-[1.22] text-[#f6f4ef] sm:text-5xl md:text-6xl lg:text-[4.5rem]">
            كل مشروع عظيم يبدأ بفكرة.
          </h1>

          <p className="hero-reveal mt-5 max-w-xl text-base font-light leading-[1.9] text-[#d6dbe4] sm:text-lg md:text-xl">
            رحلة بناء تبدأ من رؤية... وتتحول إلى واقع.
          </p>

          <div className="hero-reveal mt-10 flex flex-wrap items-center gap-6">
            <button
              type="button"
              id="hero-explore-btn"
              onClick={handleExploreClick}
              className="group inline-flex items-center gap-4 border border-[#d4b26c]/60 bg-[#070b14]/55 px-6 py-3.5 text-sm font-medium text-[#f6f4ef] backdrop-blur-sm transition-all duration-300 hover:border-[#d4b26c] hover:bg-[#d4b26c] hover:text-[#070b14] cursor-pointer"
            >
              <span>اكتشف رحلة البناء</span>
              <ChevronDown
                className="h-4 w-4 text-[#d4b26c] transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-[#070b14]"
                strokeWidth={1.6}
              />
            </button>
          </div>
        </div>

        {/* Subtle Animated Scroll Indicator */}
        <div className="hero-reveal mt-12 flex w-full items-end justify-between border-t border-white/[0.08] pt-6 md:mt-16">
          <div className="flex items-center gap-4">
            <div className="relative h-12 w-[1px] overflow-hidden bg-white/15" aria-hidden="true">
              <div className="animate-scroll-line absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[#d4b26c] to-[#e7d1a1]" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium text-[#e7d1a1]">مرّر للأسفل</span>
              <span className="text-[11px] text-[#a8b1c0]">
                للتحكم المباشر في مراحل البناء
              </span>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-xs text-[#a8b1c0] sm:flex">
            <span className="tabular-nums tracking-widest text-[#e7d1a1]">00%</span>
            <span className="h-[1px] w-16 bg-gradient-to-l from-[#d4b26c]/60 to-white/15" />
            <span className="tabular-nums tracking-widest">100%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
