"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ElectricCarSVG from "./ElectricCarSVG";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-badge", { opacity: 0, y: -16, duration: 0.5, delay: 0.1 })
        .from(".hero-logo", { opacity: 0, x: -20, duration: 0.6 }, "-=0.2")
        .from(".hero-h1", { opacity: 0, y: 40, duration: 0.8 }, "-=0.3")
        .from(".hero-desc", { opacity: 0, y: 24, duration: 0.6 }, "-=0.4")
        .from(".hero-cta-wrap", { opacity: 0, y: 20, duration: 0.5 }, "-=0.3")
        .from(".hero-trust", { opacity: 0, duration: 0.4 }, "-=0.2")
        .from(".hero-car-wrap", { opacity: 0, x: 50, duration: 0.9, ease: "power2.out" }, "-=0.8")
        .from(".float-card", { opacity: 0, y: 16, scale: 0.92, duration: 0.4, stagger: 0.12 }, "-=0.4");

      gsap.to(".hero-car-wrap", {
        y: -14, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.to(".float-card-1", {
        y: -7, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.to(".float-card-2", {
        y: 7, duration: 3.1, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.5,
      });
      gsap.to(".float-card-3", {
        y: -5, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-brand-black"
    >
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.04) 1px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />
      {/* Yellow warm glow — top right */}
      <div className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full bg-brand-yellow/10 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-32 md:py-24">

        {/* ---- LEFT ---- */}
        <div className="flex flex-col gap-6 order-2 lg:order-1">
          <div className="hero-badge inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-brand-yellow/10 border border-brand-yellow/25">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow animate-pulse" />
            <span className="text-brand-yellow text-xs font-semibold uppercase tracking-widest">
              Pelotas, RS — Brasil
            </span>
          </div>

          <div className="hero-logo">
            <Image src="/logo-dark.webp" alt="Movi Eletrik" width={160} height={107} priority className="h-11 w-auto" />
          </div>

          <h1 className="hero-h1 font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-brand-white">
            Mobilidade{" "}
            <span className="text-brand-yellow">elétrica</span>
            {", "}onde<br />você precisar
          </h1>

          <p className="hero-desc text-brand-body text-base md:text-lg leading-relaxed max-w-[420px]">
            Transporte de passageiros, entrega expressa e logística com veículos 100% elétricos em Pelotas e região.
          </p>

          <div className="hero-cta-wrap flex flex-col sm:flex-row gap-3">
            <a
              href="#contato"
              className="inline-flex items-center justify-center h-12 px-7 rounded-xl bg-brand-yellow text-brand-ink font-semibold text-sm hover:brightness-105 active:scale-95 transition-all duration-150 shadow-[0_4px_20px_rgba(252,213,53,0.4)]"
            >
              Sou Passageiro
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl border-2 border-brand-border text-brand-white font-semibold text-sm hover:border-brand-white/40 hover:bg-brand-white/5 transition-all duration-200"
            >
              Sou Motorista
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </a>
          </div>

          <div className="hero-trust flex flex-wrap items-center gap-x-4 gap-y-1 text-brand-muted text-xs">
            {["Frota 100% elétrica", "Zero emissões", "Rastreamento GPS"].map((t, i) => (
              <span key={t} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-brand-border mr-2.5">·</span>}
                <span className="text-brand-yellow font-bold">✓</span>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* ---- RIGHT: Car + floating cards ---- */}
        <div className="relative order-1 lg:order-2 flex items-center justify-center min-h-[300px] lg:min-h-0">

          {/* Floating card 1 — top left: Motorista a caminho */}
          <div className="float-card float-card-1 absolute top-2 left-0 sm:-left-4 bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-brand-border p-3.5 hidden sm:flex items-center gap-2.5 z-10">
            <div className="w-9 h-9 rounded-full bg-brand-yellow flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-brand-ink" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div>
              <p className="text-brand-white font-semibold text-xs leading-none mb-0.5">Motorista a caminho</p>
              <p className="text-brand-muted text-[11px]">3 min · Veículo elétrico</p>
            </div>
          </div>

          {/* Car SVG */}
          <div className="hero-car-wrap w-full max-w-[500px]">
            <ElectricCarSVG className="w-full" bgColor="#FFFFFF" />
          </div>

          {/* Floating card 2 — bottom right: CO2 */}
          <div className="float-card float-card-2 absolute bottom-4 right-0 sm:-right-4 bg-brand-yellow rounded-2xl shadow-[0_8px_32px_rgba(252,213,53,0.35)] p-4 hidden sm:block z-10">
            <p className="text-brand-ink font-bold text-2xl leading-none">0 kg</p>
            <p className="text-brand-ink/70 text-[11px] mt-1">CO₂ nesta viagem</p>
          </div>

          {/* Floating card 3 — right center: Rating */}
          <div className="float-card float-card-3 absolute top-1/2 -translate-y-1/2 right-0 lg:-right-4 bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-brand-border p-3.5 hidden lg:block z-10">
            <div className="flex gap-0.5 mb-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-3 h-3 text-brand-yellow" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <p className="text-brand-white font-bold text-lg leading-none">4.9</p>
            <p className="text-brand-muted text-[11px] mt-0.5">Avaliação média</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-30">
        <div className="w-px h-10 bg-gradient-to-b from-brand-yellow to-transparent" />
      </div>
    </section>
  );
}
