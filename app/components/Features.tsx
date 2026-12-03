"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Zero Emissões",
    body: "Frota 100% elétrica elimina completamente as emissões de CO₂, contribuindo para uma cidade mais limpa e saudável.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    title: "Silencioso & Confortável",
    body: "Veículos elétricos entregam uma experiência de viagem suave, sem ruído de motor, com climatização eficiente.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
    title: "App Intuitivo",
    body: "Solicite, acompanhe e avalie em segundos. Plataforma web e app com rastreamento GPS em tempo real.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: "Cobertura Regional",
    body: "Operação em Pelotas e toda a região sul do RS, com expansão progressiva para municípios da Grande Pelotas.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    title: "Motoristas Certificados",
    body: "Profissionais treinados, verificados e avaliados continuamente para garantir segurança e qualidade no atendimento.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Gestão de Frota",
    body: "Dashboard completo para empresas monitorarem consumo de energia, rotas, desempenho e relatórios de emissões.",
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".feat-head > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".feat-head", start: "top 80%" },
      });
      gsap.from(".feat-item", {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".feat-grid", start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vantagens"
      className="py-20 md:py-28 bg-brand-surface px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="feat-head flex flex-col items-center text-center mb-14 gap-4">
          <span className="text-brand-yellow text-xs font-semibold uppercase tracking-[0.15em]">
            Por que nos escolher
          </span>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-brand-white max-w-2xl leading-tight">
            Tudo que um serviço de{" "}
            <span className="text-brand-yellow">mobilidade elétrica</span>{" "}
            precisa ter
          </h2>
        </div>

        <div className="feat-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="feat-item group flex flex-col gap-4 p-6 rounded-2xl bg-brand-black border border-brand-border hover:border-brand-yellow/25 transition-colors duration-300"
            >
              <div className="w-9 h-9 rounded-lg bg-brand-yellow/10 border border-brand-yellow/20 flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow/15 transition-colors">
                {f.icon}
              </div>
              <div>
                <h3 className="text-brand-white font-semibold text-base mb-2">
                  {f.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed">
                  {f.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
