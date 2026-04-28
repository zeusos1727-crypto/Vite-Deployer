import React, { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const images = [
  { id: 1, src: "/images/gallery-1.png", alt: "Galleta con chocolate derretido" },
  { id: 2, src: "/images/gallery-2.png", alt: "Manos colocando galletas en bandeja" },
  { id: 3, src: "/images/gallery-3.png", alt: "Ingredientes premium" },
  { id: 4, src: "/images/gallery-4.png", alt: "Galleta partida a la mitad" },
  { id: 5, src: "/images/product-choco.png", alt: "Galletas en rejilla" },
  { id: 6, src: "/images/product-confeti.png", alt: "Galleta de confeti" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Galería
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto font-light">
            Un vistazo a nuestro proceso artesanal y el resultado final.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {images.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group bg-muted aspect-square ${
                idx === 0 || idx === 3 ? "md:col-span-2 lg:col-span-1 lg:row-span-2 aspect-auto" : ""
              }`}
              onClick={() => setSelectedImage(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-1 bg-transparent border-none shadow-none text-white">
          <DialogTitle className="sr-only">Imagen de la galería</DialogTitle>
          <DialogDescription className="sr-only">Vista ampliada de la imagen seleccionada de la galería</DialogDescription>
          {selectedImage && (
            <div className="relative rounded-lg overflow-hidden flex items-center justify-center">
              <img
                src={selectedImage}
                alt="Vista ampliada"
                className="max-h-[85vh] w-auto object-contain rounded-lg"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
