import React from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sofía Reyes",
    avatar: "/images/avatar_1.jpg",
    quote: "Las mejores galletas que he probado en mi vida. La textura es perfecta y el sabor del chocolate amargo es de otro mundo.",
  },
  {
    id: 2,
    name: "Diego Londoño",
    avatar: "/images/avatar_2.jpg",
    quote: "Perfectas para regalar, mis amigos quedaron encantados. La presentación es impecable y se nota la calidad desde que abres la caja.",
  },
  {
    id: 3,
    name: "Valentina Cruz",
    avatar: "/images/avatar_3.jpg",
    quote: "El sabor del chocolate es increíble, se nota la calidad. Siempre pido para las reuniones familiares y son un éxito rotundo.",
  },
  {
    id: 4,
    name: "Mateo Herrera",
    avatar: "/images/avatar_1.jpg",
    quote: "Muy frescas y el empaque es precioso. La de confeti me transportó a mi infancia, es suave y deliciosa.",
  }
];

export default function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 5000, stopOnInteraction: true })
  ]);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6 opacity-80" />
        </motion.div>

        <div className="overflow-hidden cursor-grab active:cursor-grabbing max-w-6xl mx-auto" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t) => (
              <div key={t.id} className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4 pr-4">
                <div className="bg-card border shadow-sm rounded-2xl p-8 h-full flex flex-col items-center text-center">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-primary/20"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=F4F1EA&color=1C1C1C`;
                    }}
                  />
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/80 font-serif italic mb-6 flex-grow text-lg">
                    "{t.quote}"
                  </p>
                  <p className="font-semibold text-foreground tracking-tight">
                    {t.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
