'use client';
import { asset } from "@/lib/contact";

import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, SquareUserRound, X, SquarePen, Send, BriefcaseBusiness, Store } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { createPortal } from "react-dom";
import { scrollToSection} from "@/utils/helpers";

const DRAWER_ANIMATION_MS = 250;

/** Endereço da página de loja online (até 18/12/2026 era /loja-virtual/) */
const LOJA_URL = "/loja-online/";

/** Itens que rolam até uma seção da home */
const SECOES = [
  { id: "sobre", label: "Quem Somos", icon: SquareUserRound },
  { id: "portfolio", label: "Portfólio", icon: BriefcaseBusiness },
  { id: "faq", label: "Como Funciona?", icon: SquarePen },
  { id: "contato", label: "Contato", icon: Send },
];

const LINK_DESKTOP = "text-white text-sm font-semibold hover:text-neongreen transition-colors uppercase cursor-pointer";
const LINK_MOBILE =
  "text-foreground font-semibold py-6 px-6 hover:bg-muted transition-colors uppercase text-sm border-b border-deepgray/20 flex items-center gap-2";

const Header = () => {
  // Na home, os itens rolam até a seção; nas outras páginas, levam para a seção da home
  const pathname = usePathname();
  const naHome = pathname === "/" || pathname === "";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCloseDrawer = useCallback(() => {
    if (!isMenuOpen && !isClosing) return;
    setIsMenuOpen(false);
    setIsClosing(true);
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setIsClosing(false);
      closeTimeoutRef.current = null;
    }, DRAWER_ANIMATION_MS);
  }, [isMenuOpen, isClosing]);

  const handleToggleMenu = useCallback(() => {
    if (isClosing) return;
    if (isMenuOpen) {
      handleCloseDrawer();
    } else {
      setIsMenuOpen(true);
    }
  }, [isMenuOpen, isClosing, handleCloseDrawer]);

  // Bloquear scroll do body quando o menu mobile estiver aberto (evita barra de rolagem)
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Limpar timeout ao desmontar
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);


  return (
    <header className="fixed top-3 left-0 right-0 z-[100] bg-[#141a26]/80 backdrop-blur-sm landscape:w-[90%] portrait:w-[97%] max-w-[1400px] rounded-full mx-auto pl-2 pr-0 pt-0">
      <nav className=" mx-auto px-4 py-3">
        <div className="flex items-center justify-between portrait:flex-col portrait:items-center portrait:gap-4">
          {/* Logo */}          
          <div className="flex items-center gap-2 justify-between w-full">                 
            <div className="landscape:w-[20%]">
              <a href={asset("/")} aria-label="Pura Web, página inicial">
                <img 
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo-pura.webp`}
                  alt="Pura Web" 
                  width="121" 
                  height="57" 
                  className="mt-[-16px] portrait:w-[100px] portrait:h-[47px] portrait:max-w-none portrait:ml-[-10px]"              
                />
              </a>
            </div>
           
            <nav className="flex items-center justify-center gap-8 xl:gap-12 portrait:hidden landscape:w-[60%]">
              {SECOES.map(({ id, label }) =>
                naHome ? (
                  <Link key={id} href="#" onClick={() => scrollToSection(`#${id}`, 50)} className={LINK_DESKTOP}>
                    {label}
                  </Link>
                ) : (
                  <a key={id} href={asset(`/#${id}`)} className={LINK_DESKTOP}>
                    {label}
                  </a>
                )
              )}
              <a href={asset(LOJA_URL)} className={LINK_DESKTOP} aria-current={pathname?.startsWith("/loja-online") ? "page" : undefined}>
                Loja Pronta
              </a>
            </nav>          
            <div className="landscape:w-[20%] flex justify-end">
              <a href={asset("/diagnostico/")} className="landscape:w-[210px] flex items-center justify-center gap-2 text-white text-md font-bold transition-colors bg-neongreen hover:bg-deepgray px-4 py-2 rounded-full border-2 border-neongreen hover:border-white portrait:py-1 portrait:px-3 portrait:mr-9 portrait:text-[14px]">      
                Diagnóstico grátis <Send className="w-5 h-5 portrait:hidden" />
              </a>
            </div>
          </div>


          {/* Mobile Menu Button - only on mobile */}
          <button
            type="button"
            className="absolute right-4 top-4 md:hidden"
            onClick={handleToggleMenu}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            disabled={isClosing}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile drawer: renderizado em portal; ao fechar desliza para a esquerda */}
        {(isMenuOpen || isClosing) &&
          typeof document !== "undefined" &&
          createPortal(
            <div className="md:hidden">
              <div
                className="fixed inset-0 bg-black/50 z-[200]"
                aria-hidden
                onClick={handleCloseDrawer}
              />
              <aside
                className={`fixed left-0 top-0 bottom-0 w-[85vw] min-w-[280px] bg-background shadow-xl z-[210] flex flex-col overflow-y-auto ${isClosing ? "drawer-slide-out" : "drawer-slide-in"}`}
                role="dialog"
                data-wa-local="menu-mobile"
                style={{
                  backgroundImage: `url(${process.env.NEXT_PUBLIC_BASE_PATH || ''}/mobile-menu-texture.png)`,
                  backgroundSize: '100% auto',
                  backgroundPosition: 'bottom left',
                  backgroundRepeat: 'no-repeat',
                  
                }}
                aria-label="Menu de navegação"
              >
                <div className="bg-deepgray flex items-center justify-center h-[140px] mb-2 border-b-[15px] border-neongreen">
                  <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo-pura.webp`} alt="Pura Web" width="121" height="57" className="w-[121px] h-[57px] mt-[-10px]" />
                </div>
                <nav className="flex flex-col gap-1">
                  {SECOES.map(({ id, label, icon: Icone }) =>
                    naHome ? (
                      <Link
                        key={id}
                        href="#"
                        onClick={() => {
                          scrollToSection(`#${id}`, id === "contato" ? 5 : 50);
                          handleCloseDrawer();
                        }}
                        className={LINK_MOBILE}
                      >
                        <Icone className="w-5 h-5" />
                        {label}
                      </Link>
                    ) : (
                      <a key={id} href={asset(`/#${id}`)} onClick={handleCloseDrawer} className={LINK_MOBILE}>
                        <Icone className="w-5 h-5" />
                        {label}
                      </a>
                    )
                  )}
                  <a href={asset(LOJA_URL)} onClick={handleCloseDrawer} className={LINK_MOBILE}>
                    <Store className="w-5 h-5" />
                    Loja Pronta
                  </a>

                  <a
                    href={asset("/diagnostico/")}
                    className="text-foreground font-semibold py-6 px-6 hover:bg-muted transition-colors uppercase text-sm border-b border-deepgray/20 flex items-center gap-2"
                    onClick={handleCloseDrawer}
                  >
                    <Send className="w-5 h-5" />
                    <span>Diagnóstico grátis</span>
                  </a>
                </nav>               
              </aside>
            </div>,
            document.body
          )}
      </nav>
    </header>
  );
};

export default Header;
