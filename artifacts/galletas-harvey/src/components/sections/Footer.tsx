import React, { useState } from "react";
import { Instagram, MessageCircle, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("¡Gracias por suscribirte!", {
        description: "Pronto recibirás nuestras novedades."
      });
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#1C1C1C] text-[#FFFEF7] pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="font-serif text-3xl font-bold tracking-tight mb-4 text-white">
              Galletas Harvey
            </h3>
            <p className="text-[#FFFEF7]/70 font-light max-w-xs">
              Galletas artesanales hechas con amor. El placer en cada mordida.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-medium text-lg mb-6 text-white tracking-wide">Enlaces</h4>
            <nav className="flex flex-col gap-3">
              <a href="#inicio" className="text-[#FFFEF7]/70 hover:text-[#D4AF37] transition-colors">Inicio</a>
              <a href="#nosotros" className="text-[#FFFEF7]/70 hover:text-[#D4AF37] transition-colors">Nosotros</a>
              <a href="#menu" className="text-[#FFFEF7]/70 hover:text-[#D4AF37] transition-colors">Menú</a>
              <a href="#galeria" className="text-[#FFFEF7]/70 hover:text-[#D4AF37] transition-colors">Galería</a>
              <a href="#pedidos" className="text-[#FFFEF7]/70 hover:text-[#D4AF37] transition-colors">Pedidos</a>
              <a href="#contacto" className="text-[#FFFEF7]/70 hover:text-[#D4AF37] transition-colors">Contacto</a>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-medium text-lg mb-6 text-white tracking-wide">Newsletter</h4>
            <p className="text-[#FFFEF7]/70 font-light mb-4">
              Suscríbete para recibir promociones y novedades.
            </p>
            <form onSubmit={handleSubscribe} className="w-full max-w-xs flex gap-2">
              <Input 
                type="email" 
                placeholder="Tu correo" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus-visible:ring-[#D4AF37]"
              />
              <Button type="submit" className="bg-[#D4AF37] text-[#1C1C1C] hover:bg-[#D4AF37]/90">
                Suscribirme
              </Button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/10 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[#FFFEF7]/50 text-sm font-light">
            © 2026 Galletas Harvey. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center gap-4">
            <a href="#" className="text-[#D4AF37] hover:text-white transition-colors p-2" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://wa.me/5215555555555" className="text-[#D4AF37] hover:text-white transition-colors p-2" aria-label="WhatsApp">
              <MessageCircle className="w-5 h-5" />
            </a>
            <a href="mailto:hola@galletasharvey.com" className="text-[#D4AF37] hover:text-white transition-colors p-2" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
