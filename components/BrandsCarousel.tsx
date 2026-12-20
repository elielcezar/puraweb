'use client';

import Image from 'next/image';

const BrandsCarousel = () => {

  const brands = [
    { name: 'Assaí', image: 'logo-assai.webp' },
    { name: 'Buscapé', image: 'logo-buscape.webp' },
    { name: 'Lojas Americanas', image: 'logo-americanas.webp' },
    { name: 'Gazeta do Povo', image: 'logo-gazeta.webp' },
    { name: "McDonald's", image: 'logo-mc4.webp' },
    { name: 'Uninter', image: 'logo-uninter.webp' },
    { name: 'Subway', image: 'logo-sub.webp' },
    { name: 'Assaí', image: 'logo-assai.webp' },
    { name: 'Buscapé', image: 'logo-buscape.webp' },
    { name: 'Lojas Americanas', image: 'logo-americanas.webp' },
    { name: 'Gazeta do Povo', image: 'logo-gazeta.webp' },
    { name: "McDonald's", image: 'logo-mc4.webp' },
    { name: 'Uninter', image: 'logo-uninter.webp' },
    { name: 'Subway', image: 'logo-sub.webp' },
    { name: 'Assaí', image: 'logo-assai.webp' },
    { name: 'Buscapé', image: 'logo-buscape.webp' },
    { name: 'Lojas Americanas', image: 'logo-americanas.webp' },
    { name: 'Gazeta do Povo', image: 'logo-gazeta.webp' },
    { name: "McDonald's", image: 'logo-mc4.webp' },
    { name: 'Uninter', image: 'logo-uninter.webp' },
    { name: 'Subway', image: 'logo-sub.webp' }
  ];



  return (
    <section id="brands" className="py-20 bg-background">
      <div className="text-center mb-16">
        <p className="mx-auto leading-none font-pacifico text-neongreen text-[4rem] portrait:text-[2.75rem] mb-[-20px] portrait:mb-[-10px]">
          Temos experiência com
        </p>
        <h2 className="mb-4 mx-auto font-oswald text-[64px] md:text-[96px] leading-tight portrait:text-[48px]" style={{ textShadow: '5px 5px 5px rgba(0, 0, 0, 0.15)', letterSpacing: '-3px' }}>
          Grandes Marcas
        </h2>
        <p className="text-2xl text-deepgray max-w-[54rem] mx-auto portrait:text-xl portrait:px-4">
          Criamos site, landing page e loja online para a sua empresa com o mesmo cuidado que já dedicamos a marcas como Assaí, McDonald&apos;s e Subway.
        </p>
      </div>


      <div className="mx-auto">
        {/* Infinite Scroll Carousel */}
        <div className="overflow-hidden">
          <div
            className="flex animate-infinite-scroll"
            style={{
              width: 'max-content',
            }}
          >
            {brands.map((brand, index) => (
              <div key={`first-${index}`} className="flex-[0_0_auto] w-[220px] mr-8 portrait:w-[180px]">

                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/${brand.image}`}
                    // Só a primeira aparição de cada marca tem alt; as repetições da faixa
                    // são decorativas
                    alt={brands.findIndex((b) => b.name === brand.name) === index ? `Logo ${brand.name}` : ""}
                    // lazy: a faixa é a última seção; sem isso os 7 logos eram
                    // pré-carregados no começo da página
                    loading="lazy"
                    decoding="async"
                    className="max-h-[90px] max-w-[200] portrait:max-w-[150px]"
                  />
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandsCarousel;

