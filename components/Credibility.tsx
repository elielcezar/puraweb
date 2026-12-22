/**
 * Faixa verde antes dos modelos com o dado da Stanford Web Credibility
 * Research. O título segue os tamanhos dos títulos das outras seções
 * (Oswald, 58px em tela vertical), mas no desktop é menor (76px, contra 96px
 * dos outros), com entrelinha menor porque aqui ele ocupa várias linhas.
 */
const Credibility = () => (
  <section
    className="bg-neongreen py-20 portrait:py-14"
    // mesmo degradê do bloco de planos "já tem um site" (Planos.css, .pw-pl-verde)
    style={{ backgroundImage: "linear-gradient(to bottom, #17becf 0%, #17cfaa 100%)" }}
    aria-labelledby="credibility-title"
  >
    <div className="container mx-auto text-center portrait:px-4">
      <p className="mb-4 text-[19px] font-bold uppercase tracking-[0.08em] text-white portrait:text-[15px]">
        Stanford Web Credibility Research:
      </p>
      <h2
        id="credibility-title"
        className="mx-auto max-w-[1100px] font-oswald text-[64px] leading-[1.05] text-[#0b0f19] [text-wrap:balance] md:text-[76px] portrait:text-[44px]"
        style={{ letterSpacing: "-3px", textShadow: "5px 5px 5px rgba(0, 0, 0, 0.15)" }}
      >
        75% dos usuários julgam a credibilidade de uma empresa pelo design de seu site
      </h2>
    </div>
  </section>
);

export default Credibility;
