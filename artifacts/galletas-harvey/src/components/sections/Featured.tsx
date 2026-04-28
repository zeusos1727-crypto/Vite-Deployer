import React from "react";
import { motion } from "framer-motion";

export default function Featured() {
  return (
    <section className="py-2 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden group"
          >
            <img
              src="/images/featured-1.png"
              alt="Galletas empacadas para regalo"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
              <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold tracking-wider uppercase rounded-full mb-3">
                Regalo ideal
              </span>
              <h3 className="text-white font-serif text-2xl md:text-3xl font-medium">
                La favorita de nuestros clientes
              </h3>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden group"
          >
            <img
              src="/images/featured-2.png"
              alt="Galletas en platón para celebración"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
              <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold tracking-wider uppercase rounded-full mb-3">
                Eventos
              </span>
              <h3 className="text-white font-serif text-2xl md:text-3xl font-medium">
                Perfecta para cualquier ocasión
              </h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
