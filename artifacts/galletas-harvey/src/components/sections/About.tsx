import React from "react";
import { motion } from "framer-motion";
import { Leaf, HandHeart, Sparkles } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <Leaf className="w-6 h-6 text-primary" />,
      title: "Ingredientes naturales",
      desc: "Seleccionamos cuidadosamente ingredientes de origen natural, sin conservadores artificiales."
    },
    {
      icon: <HandHeart className="w-6 h-6 text-primary" />,
      title: "Hecho a mano",
      desc: "Cada galleta es moldeada y horneada con dedicación artesanal todos los días."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-primary" />,
      title: "Frescura garantizada",
      desc: "Horneamos en pequeños lotes para asegurar la mejor calidad y textura en cada entrega."
    }
  ];

  return (
    <section id="nosotros" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/images/about.png"
                alt="Manos amasando masa en mesa enharinada"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-secondary/10 rounded-full blur-2xl -z-10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
              El arte de la simpleza y el sabor premium
            </h2>
            <p className="text-lg text-foreground/80 mb-10 leading-relaxed font-light">
              En Galletas Harvey, creemos que la magia ocurre cuando combinas 
              ingredientes de la más alta calidad con un proceso verdaderamente artesanal. 
              Nuestra receta perfeccionada logra el balance ideal: crujiente por fuera, 
              suave por dentro y con un sabor inolvidable en cada bocado.
            </p>

            <div className="grid gap-6 sm:grid-cols-1">
              {cards.map((card, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-1 p-3 bg-muted/50 rounded-xl border border-border/50 shadow-sm">
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-foreground mb-1 tracking-tight">{card.title}</h3>
                    <p className="text-foreground/70 font-light leading-snug">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
