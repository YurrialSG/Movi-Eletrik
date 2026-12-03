import Image from "next/image";

const footerLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#vantagens", label: "Vantagens" },
  { href: "#contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-footer border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <Image
              src="/logo.webp"
              alt="Movi Eletrik"
              width={120}
              height={80}
              className="h-9 w-auto opacity-80"
            />
            <p className="text-white/40 text-xs leading-relaxed max-w-xs">
              Plataforma de mobilidade elétrica em Pelotas, RS.
              <br />
              Zero emissões. Máxima eficiência.
            </p>
          </div>

          <nav>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/50 text-sm hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/35 text-xs">
          <span>© 2026 Movi Eletrik Ltda — CNPJ 70.325.047/0001-00</span>
          <span>Pelotas, RS — Brasil</span>
        </div>
      </div>
    </footer>
  );
}
