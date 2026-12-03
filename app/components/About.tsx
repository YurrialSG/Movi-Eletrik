"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "100%", label: "Frota elétrica", detail: "Zero combustíveis fósseis" },
  { value: "0 kg", label: "CO₂ por viagem", detail: "Impacto ambiental zero" },
  { value: "24/7", label: "Disponibilidade", detail: "Sempre que você precisar" },
  { value: "2026", label: "Fundação", detail: "Pelotas, RS" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-stat", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-stats",
          start: "top 80%",
        },
      });

      gsap.from(".about-text > *", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-text",
          start: "top 80%",
        },
      });

      gsap.from(".about-bolt", {
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: ".about-bolt",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="py-20 md:py-28 bg-brand-surface"
    >
      {/* Stats strip */}
      <div className="about-stats border-y border-brand-border mb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`about-stat py-8 px-6 ${
                i < stats.length - 1 ? "border-r border-brand-border" : ""
              }`}
            >
              <span className="text-brand-yellow font-bold text-3xl md:text-4xl block leading-none mb-1">
                {s.value}
              </span>
              <span className="text-brand-white font-medium text-sm block mb-0.5">
                {s.label}
              </span>
              <span className="text-brand-muted text-xs">{s.detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="about-text flex flex-col gap-6">
          <span className="text-brand-yellow text-xs font-semibold uppercase tracking-[0.15em]">
            Sobre a empresa
          </span>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-brand-white leading-tight">
            O futuro do transporte
            <br />
            <span className="text-brand-yellow">já chegou em Pelotas</span>
          </h2>
          <p className="text-brand-body text-base md:text-lg leading-relaxed">
            Fundada em 2026 em Pelotas, RS, a Movi Eletrik é uma plataforma de
            mobilidade elétrica que conecta passageiros e cargas ao destino com
            veículos 100% elétricos, tecnologia de rastreamento em tempo real e
            motoristas profissionais.
          </p>
          <p className="text-brand-body text-base leading-relaxed">
            Nossa missão é democratizar o transporte limpo e eficiente no sul do
            Brasil, reduzindo emissões e elevando o padrão de serviço para
            pessoas e empresas da região.
          </p>
          <a
            href="#servicos"
            className="inline-flex items-center gap-2 text-brand-yellow text-sm font-semibold hover:gap-3 transition-all duration-200 self-start group"
          >
            Conheça nossos serviços
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </a>
        </div>

        <div className="about-bolt flex items-center justify-center">
          <div className="relative w-56 h-56 md:w-64 md:h-64">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border border-brand-yellow/15" />
            <div className="absolute inset-4 rounded-full border border-brand-yellow/10" />
            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-brand-yellow/5 blur-2xl" />
            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-brand-yellow/10 border border-brand-yellow/25 flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-brand-yellow"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
            </div>
            {/* Orbit dots */}
            {[0, 72, 144, 216, 288].map((deg) => {
              const r = (deg * Math.PI) / 180;
              const x = 50 + 46 * Math.cos(r);
              const y = 50 + 46 * Math.sin(r);
              return (
                <div
                  key={deg}
                  className="absolute w-2 h-2 rounded-full bg-brand-yellow/40"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
