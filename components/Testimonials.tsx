'use client';

import { motion } from "framer-motion";
import TracoCurvo from "@/components/TracoCurvo";
import { Star, Quote } from "lucide-react";
import { DEPOIMENTOS, type Depoimento } from "@/lib/depoimentos";

type Testimonial = Depoimento;

const Testimonials = () => {
    const testimonials = DEPOIMENTOS;

    
const TestimonialCard = ({ testimonial, className }: { testimonial: Testimonial; className?: string }) => (
    <div className={className}>
        <div className="group bg-white p-6 border border-border hover:border-neongreen rounded-sm shadow-sm hover:shadow-lg transition-all duration-300 relative">
            <Quote className="absolute top-4 right-4 w-8 h-8 text-deepgray/10" />

            <div className="flex items-center mb-4 gap-3">
                <div className="w-11 h-11 bg-neongreen/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-neongreen font-bold text-lg">
                        {testimonial.name.charAt(0)}
                    </span>
                </div>
                <div>
                    <p className="font-semibold text-foreground text-md">{testimonial.name}</p>
                </div>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed mb-4">"{testimonial.content}"</p>

            <div className="flex items-center justify-between">
                <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                </div>
                <span className="text-xs text-muted-foreground">{testimonial.location}</span>
            </div>
        </div>
    </div>
);


    return (
        <section id="depoimentos" className="py-20 md:px-10">
            <div className="container mx-auto portrait:px-0 portrait:mx-0">
                {/* Header */}
                <div className="text-center mb-10 portrait:px-4">            
                    <p className="mx-auto leading-none font-pacifico text-neongreen text-[4rem] portrait:text-[2.75rem] mb-[-20px] portrait:mb-[-10px]">
                        Centenas de clientes
                    </p>
                    <h2 className="mb-0 mx-auto font-oswald text-[64px] md:text-[96px] leading-tight portrait:text-[64px]" style={{ textShadow: '5px 5px 5px rgba(0, 0, 0, 0.15)', letterSpacing: '-3px' }}>
                        satisfeitos
                    </h2>
                    <TracoCurvo className="mx-auto mb-5" />
                    <div className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-6 py-3 shadow-sm mb-0">
                        <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                        <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                        <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                        <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                        <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                        <p>
                            <span className="text-foreground text-2xl font-bold">4.8</span>
                            <span className="text-foreground text-md font-normal">/5.0</span>
                        </p>
                    </div>
                </div>    

                {/* Mobile: horizontal scroll (one full card + peek of next) */}
                <motion.div
                    className="md:hidden flex overflow-x-auto snap-x snap-mandatory ml-2 gap-4 pb-2 scrollbar-hide"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard
                            key={index}
                            testimonial={testimonial}
                            className="snap-start flex-shrink-0 w-[85vw] max-w-[340px]"
                        />
                    ))}
                </motion.div>

                {/* Desktop: masonry grid */}
                <div className="hidden md:block testimonials-masonry">
                    <motion.div
                        className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                className="break-inside-avoid mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                            >
                                <TestimonialCard testimonial={testimonial} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Google Reviews Badge */}
                <div className="text-center mt-4 flex flex-col items-center">
                    <p className="text-muted-foreground mb-4">Avaliações verificadas de clientes reais</p>
                    <div className="bg-white px-6 py-3 rounded-full shadow-md border inline-flex items-center gap-3">
                        <img
                            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/google-logo.png`}
                            alt="Google"
                            width="80"
                            height="26"
                            loading="lazy"
                            decoding="async"
                        />
                        <span className="text-sm font-medium text-foreground">Empresa Verificada</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
