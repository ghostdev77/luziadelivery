import Link from "next/link";
import { Logo } from "./Logo";
import { siteConfig } from "@/lib/mock-data";

export function Footer() {
  const socialLinks = [
    { name: "WhatsApp", href: `https://wa.me/${siteConfig.whatsappNumero}` },
    { name: "Instagram", href: "#" },
  ];

  const footerSections = [
    {
      title: "ℹ️ Sobre Nós",
      links: [
        { name: "Quem somos", href: "#" },
        { name: "Como funciona", href: "#" },
        { name: "Termos de uso", href: "#" },
      ],
    },
    {
      title: "💳 Pagamento",
      links: [
        { name: "PIX", href: "#" },
        { name: "Cartão de Crédito/Débito", href: "#" },
      ],
    },
    {
      title: "🚚 Entrega",
      links: [
        { name: `Taxa fixa: R$${siteConfig.taxaEntrega.toFixed(2).replace('.', ',')}`, href: "#" },
        { name: "Receba em casa", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            <Logo isWhite />
            <p className="max-w-xs text-sm text-primary-foreground/80">
              {siteConfig.mensagemRodape}
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 transition hover:text-primary-foreground"
                >
                  <span className="sr-only">{link.name}</span>
                  {/* You can add icons here */}
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:col-span-2">
            <div className="space-y-4">
              <h3 className="font-headline text-base font-semibold text-accent">
                📱 Contato
              </h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumero}`}
                    className="transition hover:text-primary-foreground"
                  >
                    {siteConfig.whatsappNumero}
                  </a>
                </li>
                <li>
                    <p>
                        Santa Luzia do Paruá - MA
                    </p>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-headline text-base font-semibold text-accent">
                🕐 Horários
              </h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                  <li>Seg-Sáb: {siteConfig.horarioAbertura} - {siteConfig.horarioFechamento}</li>
                  <li>Domingo: Fechado</li>
              </ul>
            </div>
            {footerSections.map((section) => (
              <div key={section.title} className="space-y-4">
                <h3 className="font-headline text-base font-semibold text-accent">
                  {section.title}
                </h3>
                <ul className="space-y-2 text-sm">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-primary-foreground/80 transition hover:text-primary-foreground">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Luzia Delivery. Todos os direitos reservados.</p>
          <p>Feito com ❤️ no Maranhão</p>
        </div>
      </div>
    </footer>
  );
}
