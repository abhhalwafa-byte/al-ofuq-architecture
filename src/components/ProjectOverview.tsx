"use client";

import { useEffect, useRef } from "react";
import { ArrowUpLeft } from "lucide-react";
import { PROJECT_METRICS } from "@/lib/projectData";
import { getGsap } from "@/lib/gsapClient";
import { withBasePath } from "@/lib/paths";

interface ProjectOverviewProps {
  onOpenInquiry: () => void;
}

export default function ProjectOverview({ onOpenInquiry }: ProjectOverviewProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".overview-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });

        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            { scale: 1.08, yPercent: -3 },
            {
              scale: 1,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: imageRef.current.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0c1220] py-24 md:py-36"
    >
      {/* Subtle architectural top divider */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-l from-transparent via-[#d4b26c]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="overview-reveal mb-5 flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#d4b26c]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.14em] text-[#e7d1a1]">
                نظرة عامة على المشروع
              </span>
            </div>
            <h2 className="overview-reveal font-display text-3xl font-bold leading-[1.28] text-[#f6f4ef] sm:text-4xl md:text-5xl">
              صرح معماري يعيد تعريف الفخامة الحضرية
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="overview-reveal text-base font-light leading-[1.9] text-[#a8b1c0]">
              يرتفع برج أُفق على تقاطع حضري حيوي ليجمع بين نقاء الزجاج المعماري، دفء
              البرونز المصقول، والمساحات الداخلية الرحبة التي صُممت بعناية لتمنح السكان
              والشركات تجربة مكانية تتجاوز التوقعات.
            </p>
          </div>
        </div>

        {/* Showcase Completed Building */}
        <div className="overview-reveal relative mt-14 overflow-hidden border border-white/[0.08] bg-[#070b14] md:mt-20">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <img
              ref={imageRef}
              src={withBasePath("/images/tower-twilight.jpg")}
              alt="برج أُفق مكتملًا في ساعة الغسق مع إضاءة ذهبية دافئة للبهو الرئيسي"
              loading="lazy"
              className="gpu-layer h-full w-full object-cover object-center"
            />
          </div>

          {/* Caption bar */}
          <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] bg-[#0a0f1c]/95 px-6 py-5 sm:flex-row sm:items-center md:px-8">
            <div className="flex items-center gap-4">
              <span className="text-xs tabular-nums text-[#d4b26c]">01</span>
              <span className="h-4 w-[1px] bg-white/15" aria-hidden="true" />
              <p className="text-sm text-[#e4e2dc]">
                الإطلالة المسائية المكتملة — واجهة زجاجية مع بهو ركني بارتفاع مزدوج
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="group inline-flex items-center gap-2 text-sm text-[#e7d1a1] transition-colors hover:text-[#f6f4ef] cursor-pointer"
            >
              <span>اطلب كتيّب المشروع</span>
              <ArrowUpLeft
                className="h-4 w-4 text-[#d4b26c] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>

        {/* Hairline Architectural Metrics */}
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/[0.08] pt-12 lg:mt-20 lg:grid-cols-4">
          {PROJECT_METRICS.map((metric) => (
            <div key={metric.label} className="overview-reveal flex flex-col gap-2">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-4xl font-bold tracking-tight text-[#f6f4ef] tabular-nums md:text-5xl">
                  {metric.value}
                </span>
                {metric.unit && (
                  <span className="text-sm font-medium text-[#d4b26c]">
                    {metric.unit}
                  </span>
                )}
              </div>
              <span className="h-[1px] w-8 bg-[#d4b26c]/45" aria-hidden="true" />
              <p className="mt-1 text-sm font-light leading-relaxed text-[#a8b1c0]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
