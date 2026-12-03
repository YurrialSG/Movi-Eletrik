"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    num: "01",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: "Transporte Executivo",
    description:
      "Viagens premium com veículos elétricos de alto padrão, motoristas certificados e rastreamento em tempo real. Conforto e pontualidade garantidos.",
    tag: "Passageiros",
  },
  {
    num: "02",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
    title: "Entrega Expressa",
    description:
      "Delivery rápido com VEs para encomendas urbanas. Rastreabilidade completa, rotas otimizadas por IA e emissão zero do início ao fim.",
    tag: "Express",
  },
  {
    num: "03",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <path d="M16 8h4l3 5v3h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: "Frete Elétrico",
    description:
      "Transporte de carga municipal e intermunicipal com veículos elétricos de carga. Redução de custos operacionais e impacto ambiental zero.",
    tag: "Logística",
  },
  {
    num: "04",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
        <path d="M9 7h6M9 11h6" />
      </svg>
    ),
    title: "Plataforma Movi",
    description:
      "App e painel de gestão para clientes e empresas. Solicite serviços, acompanhe em tempo real e acesse relatórios de frota e emissões.",
    tag: "Tecnologia",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services-head > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services-head", start: "top 80%" },
      });
      gsap.from(".svc-card", {
        y: 60,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".svc-grid", start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="servicos"
      className="py-20 md:py-28 bg-brand-black px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="services-head flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div className="flex flex-col gap-4">
            <span className="text-brand-yellow text-xs font-semibold uppercase tracking-[0.15em]">
              O que fazemos
            </span>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-brand-white leading-tight max-w-lg">
              Soluções completas em{" "}
              <span className="text-brand-yellow">mobilidade elétrica</span>
            </h2>
          </div>
          <p className="text-brand-muted text-sm md:text-base leading-relaxed max-w-sm lg:text-right">
            Da viagem executiva à entrega expressa, cada serviço é operado com
            veículos 100% elétricos.
          </p>
        </div>

        <div className="svc-grid grid sm:grid-cols-2 gap-px bg-brand-border rounded-2xl overflow-hidden">
          {services.map((s, i) => (
            <div
              key={i}
              className="svc-card group bg-brand-black hover:bg-brand-surface p-8 transition-colors duration-300 cursor-default flex flex-col gap-5"
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-xl bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow/15 transition-colors">
                  {s.icon}
                </div>
                <span className="text-brand-muted font-mono text-sm font-semibold">
                  {s.num}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-brand-white font-semibold text-lg leading-tight">
                    {s.title}
                  </h3>
                </div>
                <span className="inline-block text-brand-yellow text-[10px] font-semibold uppercase tracking-widest bg-brand-yellow/20 px-2 py-0.5 rounded mb-3">
                  {s.tag}
                </span>
                <p className="text-brand-muted text-sm leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
