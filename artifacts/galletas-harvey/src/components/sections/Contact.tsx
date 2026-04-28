import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="contacto" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Contacto
          </h2>
          <p className="text-lg text-foreground/70 font-light mb-12">
            ¿Tienes alguna duda o quieres hacer un pedido especial? 
            Estamos aquí para ayudarte.
          </p>

          <div className="grid gap-8 md:grid-cols-3 mb-12">
            <div className="flex flex-col items-center p-6 bg-card rounded-2xl border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-foreground mb-2">Teléfono</h3>
              <a href="tel:+525555555555" className="text-foreground/70 hover:text-primary transition-colors">
                +52 55 5555 5555
              </a>
            </div>

            <div className="flex flex-col items-center p-6 bg-card rounded-2xl border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-foreground mb-2">Email</h3>
              <a href="mailto:hola@galletasharvey.com" className="text-foreground/70 hover:text-primary transition-colors">
                hola@galletasharvey.com
              </a>
            </div>

            <div className="flex flex-col items-center p-6 bg-card rounded-2xl border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-foreground mb-2">Ubicación</h3>
              <span className="text-foreground/70 text-center">
                Ciudad de México
              </span>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-foreground/20 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all" asChild>
              <a href="#" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-foreground/20 hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-all" asChild>
              <a href="https://wa.me/5215555555555" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <MessageCircle className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="outline" size="icon" className="w-12 h-12 rounded-full border-foreground/20 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all" asChild>
              <a href="mailto:hola@galletasharvey.com" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
