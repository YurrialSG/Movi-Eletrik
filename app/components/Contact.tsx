"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const passengerFeatures = [
  "Motoristas certificados e avaliados",
  "Rastreamento GPS em tempo real",
  "Frota 100% elétrica — zero emissões",
  "Disponível 24h em Pelotas e região",
];

const driverFeatures = [
  "Renda extra com veículo elétrico",
  "Suporte e treinamento completo",
  "Pagamento rápido e transparente",
  "Faça parte da mobilidade do futuro",
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-panel", {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".cta-grid", start: "top 78%" },
      });
      gsap.from(".cta-head > *", {
        y: 32, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ".cta-head", start: "top 82%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contato"
      className="py-20 md:py-28 bg-brand-black px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="cta-head flex flex-col items-center text-center mb-12 gap-3">
          <span className="text-brand-yellow text-xs font-semibold uppercase tracking-[0.15em]">
            Comece agora
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-white leading-tight">
            Para quem é a Movi Eletrik?
          </h2>
          <p className="text-brand-body text-base max-w-md">
            Escolha seu perfil e descubra como podemos transformar sua mobilidade.
          </p>
        </div>

        <div className="cta-grid grid md:grid-cols-2 gap-5">
          {/* Passageiros */}
          <div className="cta-panel rounded-2xl bg-brand-yellow p-8 md:p-10 flex flex-col gap-6">
            <div className="w-12 h-12 rounded-xl bg-brand-ink/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-brand-ink" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div>
              <h3 className="text-brand-ink font-bold text-2xl mb-2">Para Passageiros</h3>
              <p className="text-brand-ink/70 text-sm leading-relaxed">
                Viaje com conforto, pontualidade e zero emissões. Solicite em segundos pelo app.
              </p>
            </div>
            <ul className="flex flex-col gap-2.5">
              {passengerFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-brand-ink/80 text-sm">
                  <span className="w-5 h-5 rounded-full bg-brand-ink/15 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-brand-ink" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/5553991583897"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-brand-ink text-white font-semibold text-sm hover:opacity-90 active:scale-95 transition-all duration-150 mt-auto"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
              </svg>
              Solicitar viagem
            </a>
          </div>

          {/* Motoristas / Empresas */}
          <div className="cta-panel rounded-2xl bg-brand-ink p-8 md:p-10 flex flex-col gap-6">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <rect x="1" y="3" width="15" height="13" rx="1"/>
                <path d="M16 8h4l3 5v3h-7V8z"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl mb-2">Para Motoristas e Empresas</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Seja parceiro da Movi, seja como motorista autônomo ou empresa com frota elétrica.
              </p>
            </div>
            <ul className="flex flex-col gap-2.5">
              {driverFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-white/75 text-sm">
                  <span className="w-5 h-5 rounded-full bg-brand-yellow/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-brand-yellow" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/5553991583897"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-brand-yellow text-brand-ink font-semibold text-sm hover:brightness-105 active:scale-95 transition-all duration-150 mt-auto"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              Seja parceiro
            </a>
          </div>
        </div>

        {/* Bottom contact info */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-brand-muted text-sm">
          <a
            href="https://wa.me/5553991583897"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-brand-white transition-colors"
          >
            <svg className="w-4 h-4 text-brand-yellow" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
            </svg>
            (53) 9158-3897
          </a>
          <span className="hidden sm:block text-brand-border">·</span>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-yellow" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            R. Major Francisco Nunes de Souza, 5128 — Fragata, Pelotas, RS
          </span>
        </div>
      </div>
    </section>
  );
}
