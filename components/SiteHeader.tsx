"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#areas", label: "Áreas de Atuação" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#duvidas", label: "Dúvidas" },
] as const;

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    firstMenuLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab") {
        const menuEl = mobileMenuRef.current;
        if (!menuEl) return;

        const focusables = Array.from(
          menuEl.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !menuEl.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !menuEl.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleToggle = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (!next) {
        requestAnimationFrame(() => toggleButtonRef.current?.focus());
      }
      return next;
    });
  };

  const handleCloseForBackdrop = () => {
    setMenuOpen(false);
    toggleButtonRef.current?.focus();
  };

  const handleNavigate = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 w-full bg-[#F3F1ED]/95 backdrop-blur-md z-50 border-b border-[#1E1E1E]/12">
      <div className="max-w-7xl mx-auto px-5 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-8">
        {/* Zona 1: Marca + Wordmark em linha única */}
        <a
          href="#"
          aria-label="Início — Iandra Rocha Advocacia e Consultoria Jurídica"
          className="inline-flex items-center gap-2.5 md:gap-3 min-h-[44px] shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1511]"
        >
          <Image
            src="/logo.png"
            alt="Logotipo Iandra Rocha Advocacia e Consultoria Jurídica"
            width={48}
            height={48}
            priority
            sizes="48px"
            className="h-10 md:h-11 w-auto object-contain"
          />
          <span className="font-serif text-lg md:text-xl font-bold tracking-normal text-[#1E1E1E] whitespace-nowrap shrink-0">
            Iandra Rocha
          </span>
        </a>

        {/* Zona 2: Links de navegação desktop em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#1E1E1E]/90"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-1.5 py-1 whitespace-nowrap shrink-0 hover:text-[#6F1511] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-2 after:h-[1.5px] after:w-0 after:bg-[#6F1511] after:transition-all after:duration-200 hover:after:w-full rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6F1511]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação principal desktop + botão hambúrguer mobile */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contato"
            className="hidden md:inline-flex items-center justify-center min-h-[44px] bg-[#6F1511] text-[#F3F1ED] px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#5a110e] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1511]"
          >
            Agendar atendimento
          </a>

          <button
            ref={toggleButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={
              menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
            }
            onClick={handleToggle}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl text-[#1E1E1E] hover:bg-[#1E1E1E]/8 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1511] cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      </header>

      {/* Drawer de navegação mobile acessível */}
      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={handleCloseForBackdrop}
            className="fixed inset-x-0 top-16 bottom-0 bg-[#1E1E1E]/40 z-40 md:hidden"
          />
          <div
            ref={mobileMenuRef}
            id="mobile-menu"
            className="fixed inset-x-0 top-16 z-50 md:hidden bg-[#F3F1ED] border-b border-[#1E1E1E]/15 shadow-[0_18px_40px_-20px_rgba(30,30,30,0.35)] px-5 py-4"
          >
            <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.href}
                  ref={index === 0 ? firstMenuLinkRef : undefined}
                  href={link.href}
                  onClick={handleNavigate}
                  className="min-h-[44px] px-3 flex items-center text-base font-medium text-[#1E1E1E] hover:text-[#6F1511] hover:bg-[#1E1E1E]/5 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1511]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contato"
                onClick={handleNavigate}
                className="mt-3 w-full min-h-[44px] inline-flex items-center justify-center bg-[#6F1511] text-[#F3F1ED] px-5 py-3 rounded-xl text-base font-medium hover:bg-[#5a110e] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1511]"
              >
                Agendar atendimento
              </a>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
