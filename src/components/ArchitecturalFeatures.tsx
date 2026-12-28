"use client";

import { useEffect, useRef } from "react";
import {
  Building2,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Trees,
} from "lucide-react";
import { ARCHITECTURAL_FEATURES, type ArchitecturalFeature } from "@/lib/projectData";
import { getGsap } from "@/lib/gsapClient";

const ICON_MAP: Record<ArchitecturalFeature["icon"], typeof Layers> = {
  layers: Layers,
  building: Building2,
  shield: ShieldCheck,
  cpu: Cpu,
  sparkles: Sparkles,
  trees: Trees,
};

export default function ArchitecturalFeatures() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".feature-card", {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".features-grid",
            start: "top 80%",
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative bg-[#070b14] py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Heading */}
        <div className="mb-16 max-w-2xl md:mb-20">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[#d4b26c]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.14em] text-[#e7d1a1]">
              المزايا المعمارية
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold leading-[1.28] text-[#f6f4ef] sm:text-4xl md:text-5xl">
            هندسة صُممت لتدوم وتُلهم
          </h2>
          <p className="mt-5 text-base font-light leading-[1.9] text-[#a8b1c0]">
            كل عنصر في برج أُفق يعكس توازنًا مدروسًا بين الكفاءة الهندسية والجماليات
            المعمارية الهادئة، من أعماق الأساسات وحتى أعلى نقطة في السقف.
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {ARCHITECTURAL_FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <article
                key={feature.id}
                className="feature-card group relative flex flex-col justify-between bg-[#0c1220] p-8 transition-colors duration-500 hover:bg-[#11192b] md:p-10"
              >
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#d4b26c]/25 bg-[#070b14]/60 text-[#d4b26c] transition-colors duration-300 group-hover:border-[#d4b26c]/70">
                      <Icon className="h-5 w-5" strokeWidth={1.35} />
                    </span>
                    <span className="tabular-nums text-xs tracking-[0.2em] text-[#768196] transition-colors duration-300 group-hover:text-[#d4b26c]">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#f6f4ef] transition-colors duration-300 group-hover:text-[#e7d1a1]">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm font-light leading-[1.9] text-[#a8b1c0]">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-white/[0.06] pt-5">
                  <span className="h-[1px] w-5 bg-[#d4b26c]/55 transition-all duration-300 group-hover:w-8" />
                  <span className="text-xs text-[#c7cfdc]">{feature.meta}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
