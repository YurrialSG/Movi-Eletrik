"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <rect x="5" y="2" width="14" height="20" rx="2"/>
        <path d="M12 18h.01"/>
        <path d="M9 7h6M9 11h4"/>
      </svg>
    ),
    title: "Baixe o app Movi",
    body: "Disponível em breve para iOS e Android. Crie sua conta em segundos e tenha a mobilidade elétrica na palma da mão.",
  },
  {
    num: "02",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.35-4.35"/>
      </svg>
    ),
    title: "Escolha o serviço",
    body: "Transporte de passageiros, entrega expressa ou frete logístico. Informe origem e destino e confirme o pedido.",
  },
  {
    num: "03",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
    title: "Viaje sem emissões",
    body: "Um motorista certificado com veículo elétrico chega até você. Rastreamento GPS em tempo real do início ao fim.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hiw-head > *", {
        y: 32, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ".hiw-head", start: "top 82%" },
      });
      gsap.from(".hiw-step", {
        y: 48, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ".hiw-grid", start: "top 78%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-brand-surface px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="hiw-head flex flex-col items-center text-center mb-14 gap-3">
          <span className="text-brand-yellow text-xs font-semibold uppercase tracking-[0.15em]">
            Simples assim
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-white leading-tight">
            Como funciona a Movi Eletrik
          </h2>
          <p className="text-brand-body text-base max-w-md leading-relaxed">
            Em 3 passos você tem acesso a mobilidade elétrica limpa e eficiente.
          </p>
        </div>

        <div className="hiw-grid grid md:grid-cols-3 gap-6 relative">
          {/* connector line (desktop) */}
          <div className="hidden md:block absolute top-10 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)] h-px bg-brand-border z-0" />

          {steps.map((s, i) => (
            <div
              key={i}
              className="hiw-step relative bg-white rounded-2xl border border-brand-border p-7 shadow-sm flex flex-col gap-5"
            >
              {/* Number badge */}
              <div className="relative z-10 w-11 h-11 rounded-full bg-brand-yellow flex items-center justify-center">
                <span className="text-brand-ink font-bold text-sm">{s.num}</span>
              </div>

              <div className="text-brand-muted">{s.icon}</div>

              <div>
                <h3 className="text-brand-white font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-brand-body text-sm leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
