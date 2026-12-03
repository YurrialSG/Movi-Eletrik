"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ElectricCarSVG from "./ElectricCarSVG";

const sparks = [
  { top: "38%", left: "58%", delay: 0 },
  { top: "52%", left: "72%", delay: 0.5 },
  { top: "44%", left: "84%", delay: 1.1 },
  { top: "62%", left: "65%", delay: 0.8 },
  { top: "30%", left: "78%", delay: 1.5 },
  { top: "55%", left: "52%", delay: 0.3 },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-badge", { opacity: 0, y: -20, duration: 0.6, delay: 0.1 })
        .from(".hero-logo", { opacity: 0, x: -30, duration: 0.7 }, "-=0.2")
        .from(".hero-h1", { opacity: 0, y: 50, duration: 0.9 }, "-=0.3")
        .from(".hero-desc", { opacity: 0, y: 30, duration: 0.7 }, "-=0.5")
        .from(".hero-cta-wrap", { opacity: 0, y: 25, duration: 0.6 }, "-=0.4")
        .from(".hero-stats", { opacity: 0, y: 20, duration: 0.6 }, "-=0.3")
        .from(".hero-car-wrap", { opacity: 0, x: 60, duration: 1.0, ease: "power2.out" }, "-=0.9");

      // Car floating
      gsap.to(".hero-car-wrap", {
        y: -18,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Glow pulse
      gsap.to(".car-glow", {
        scale: 1.12,
        opacity: 0.18,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Sparks
      gsap.fromTo(
        ".spark",
        { opacity: 0, scale: 0.4, y: 0 },
        {
          opacity: 0.9,
          scale: 1,
          y: -24,
          duration: 1.2,
          stagger: { each: 0.4, repeat: -1, yoyo: true },
          ease: "power2.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-brand-black"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.04) 1px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Top gradient fade */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brand-black to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-black to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-28 md:py-20">
        {/* ---- LEFT: Text content ---- */}
        <div className="flex flex-col gap-7 order-2 lg:order-1">
          <div className="hero-badge inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-brand-yellow/10 border border-brand-yellow/20">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow animate-pulse" />
            <span className="text-brand-yellow text-xs font-semibold uppercase tracking-widest">
              Pelotas, RS — Brasil
            </span>
          </div>

          <div className="hero-logo">
            <Image
              src="/logo-dark.webp"
              alt="Movi Eletrik"
              width={160}
              height={107}
              priority
              className="h-12 w-auto"
            />
          </div>

          <h1 className="hero-h1 font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.08] tracking-tight">
            <span className="text-brand-white">Mobilidade</span>
            <br />
            <span className="text-brand-yellow">elétrica</span>
            <span className="text-brand-white">, onde</span>
            <br />
            <span className="text-brand-white">você precisar</span>
          </h1>

          <p className="hero-desc text-brand-body text-base md:text-lg leading-relaxed max-w-md">
            Transporte de passageiros, entrega expressa e logística com veículos
            100% elétricos. Zero emissões, máxima eficiência — tecnologia a
            serviço da mobilidade.
          </p>

          <div className="hero-cta-wrap flex flex-col sm:flex-row gap-3">
            <a
              href="#contato"
              className="inline-flex items-center justify-center h-12 px-7 rounded-lg bg-brand-yellow text-brand-ink font-semibold text-sm hover:brightness-110 active:scale-95 transition-all duration-150 shadow-[0_0_30px_rgba(252,213,53,0.3)]"
            >
              Solicitar serviço
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-lg border border-brand-border text-brand-body font-medium text-sm hover:border-brand-yellow/50 hover:text-brand-white transition-all duration-200"
            >
              Ver serviços
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </a>
          </div>

          <div className="hero-stats flex gap-6 pt-2 border-t border-brand-border">
            {[
              { value: "0", label: "Emissões CO₂" },
              { value: "100%", label: "Frota elétrica" },
              { value: "24/7", label: "Disponível" },
            ].map((s) => (
              <div key={s.label}>
                <span className="text-brand-yellow font-bold text-xl block leading-tight">
                  {s.value}
                </span>
                <span className="text-brand-muted text-xs">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ---- RIGHT: Car visual ---- */}
        <div className="relative order-1 lg:order-2 flex items-center justify-center">
          {/* Background glow */}
          <div className="car-glow absolute inset-0 rounded-full bg-brand-yellow/8 blur-[80px] scale-75 pointer-events-none" />

          {/* Sparks */}
          {sparks.map((s, i) => (
            <div
              key={i}
              className="spark absolute pointer-events-none"
              style={{ top: s.top, left: s.left }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                className="text-brand-yellow"
              >
                <path
                  d="M 6 1 L 7 5 L 11 6 L 7 7 L 6 11 L 5 7 L 1 6 L 5 5 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          ))}

          {/* Car SVG */}
          <div className="hero-car-wrap w-full max-w-[520px]">
            <ElectricCarSVG className="w-full drop-shadow-[0_8px_32px_rgba(0,0,0,0.12)]" bgColor="#FFFFFF" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <div className="w-px h-10 bg-gradient-to-b from-brand-yellow to-transparent" />
      </div>
    </section>
  );
}
