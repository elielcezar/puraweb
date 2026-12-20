import { WHATSAPP_URL, asset } from "@/lib/contact";
import { Phone, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

/** Links do rodapé: as páginas novas recebem link de todas as páginas do site */
const LINKS = [
    {
        titulo: "Serviços",
        itens: [
            { texto: "Criação de sites", href: "/criacao-de-sites/" },
            { texto: "Landing page", href: "/landing-page/" },
            { texto: "Loja online", href: "/loja-online/" },
            { texto: "Preços", href: "/precos/" },
        ],
    },
    {
        titulo: "Empresa",
        itens: [
            { texto: "Sobre a Pura Web", href: "/sobre/" },
            { texto: "Portfólio", href: "/portfolio/" },
            { texto: "Blog", href: "/blog/" },
            { texto: "Diagnóstico grátis", href: "/diagnostico/" },
        ],
    },
    {
        titulo: "Legal",
        itens: [{ texto: "Política de privacidade", href: "/privacidade/" }],
    },
];

const Footer = () => {
    return (
        <footer id="contato" className=" text-white pt-32 pb-44 bg-[#202632] portrait:px-4" style={{ background: `url(${process.env.NEXT_PUBLIC_BASE_PATH || ''}/bg-geral3.jpg) no-repeat bottom left; background-size: cover; background-attachment: fixed` }}>

            <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 text-center flex flex-col items-center gap-4">

                <img
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo-pura.webp`}
                    alt="Pura Web"
                    width="250"
                    height="95"
                    loading="lazy"
                    decoding="async"
                    className="portrait:w-[170px] portrait:h-[75px]"
                />
                
                <h2 className="text-white mt-6 mb-0 portrait:leading-tight portrait:mb-4">Pronto para conquistar mais clientes?</h2>

                <p className="text-white text-xl mt-[-20px] mb-12 portrait:mb-6 portrait:mt-6">Entre em contato e vamos fazer uma simulação com sua marca totalmente GRÁTIS! 😎</p>
                
               
                <div className="flex justify-between portrait:flex-col portrait:items-center portrait:gap-4 text-center w-full text-xl">
                    <div className="landscape:w-1/2 flex justify-center items-center gap-4 landscape:border-r portrait:flex-col portrait:gap-2">
                        <Phone className="w-10 h-10 text-neongreen" aria-hidden />
                        <p><a href="tel:+5541995077950" className="hover:text-neongreen transition-colors">(41) 99507-7950</a></p>
                    </div>
                    <div className="landscape:w-1/2 flex justify-center items-center gap-4 landscape:border-l portrait:flex-col portrait:gap-2">
                        <Mail className="w-10 h-10 text-neongreen" aria-hidden />
                        <p><a href="mailto:contato@puraweb.com.br" className="hover:text-neongreen transition-colors">contato@puraweb.com.br</a></p>
                    </div>
                </div>

                <nav aria-label="Páginas do site" className="mt-16 w-full border-t border-white/15 pt-10 text-left portrait:text-center">
                    <div className="grid gap-8 landscape:grid-cols-3 landscape:max-w-3xl landscape:mx-auto">
                        {LINKS.map((grupo) => (
                            <div key={grupo.titulo}>
                                <p className="mb-3 text-sm font-bold uppercase tracking-wider text-neongreen">{grupo.titulo}</p>
                                <ul className="space-y-2 text-base">
                                    {grupo.itens.map((item) => (
                                        <li key={item.href}>
                                            <a href={asset(item.href)} className="text-white/85 hover:text-neongreen transition-colors">
                                                {item.texto}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p className="mt-10 text-center text-sm text-white/60">
                        © {new Date().getFullYear()} Pura Web · Agência de criação de sites em Curitiba, PR
                    </p>
                </nav>

            </div>

            <div className="btn-circle" data-wa-local="botao-flutuante">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
                    <FaWhatsapp className="text-4xl text-white" aria-hidden />
                </a>
            </div>
           
        </footer>
    );
};

export default Footer;