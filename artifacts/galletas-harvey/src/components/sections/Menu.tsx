import React, { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrder } from "@/lib/order-context";

const products = [
  {
    id: "Chocolate amargo",
    name: "Galleta de chocolate amargo",
    description: "Nuestra receta insignia. Masa suave con trozos grandes de chocolate amargo fundido, un toque de sal en escamas y una textura perfecta.",
    price: 45,
    image: "/images/product-choco.png",
  },
  {
    id: "Confeti",
    name: "Galleta con confeti comestible",
    description: "Una celebración en cada bocado. Masa de vainilla y mantequilla premium, llena de confeti colorido y una textura suave inigualable.",
    price: 45,
    image: "/images/product-confeti.png",
  }
];

export default function Menu() {
  const { addToOrder } = useOrder();
  
  const handleAdd = (product: string, quantity: number) => {
    addToOrder(product, quantity);
    const formSection = document.getElementById("pedidos");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="menu" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Nuestras galletas
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto font-light">
            Elaboradas diariamente con dedicación. Elige tu favorita o llévate ambas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {products.map((product, idx) => (
            <ProductCard key={product.id} product={product} onAdd={handleAdd} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd, index }: { product: any, onAdd: any, index: number }) {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(q => Math.min(99, q + 1));
  const decrement = () => setQuantity(q => Math.max(1, q - 1));

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-card rounded-2xl overflow-hidden border shadow-sm group hover:shadow-md transition-shadow"
    >
      <div className="aspect-square overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full font-medium shadow-sm">
          ${product.price} MXN
        </div>
      </div>
      
      <div className="p-6 md:p-8 flex flex-col h-full">
        <h3 className="font-serif text-2xl font-bold mb-3">{product.name}</h3>
        <p className="text-foreground/70 font-light mb-8 flex-grow">
          {product.description}
        </p>
        
        <div className="flex items-center gap-4 mt-auto">
          <div className="flex items-center border rounded-lg overflow-hidden bg-background">
            <button 
              onClick={decrement}
              className="p-3 text-foreground/70 hover:bg-muted transition-colors active:bg-muted/80"
              aria-label="Disminuir cantidad"
            >
              <Minus size={18} />
            </button>
            <span className="w-12 text-center font-medium select-none">
              {quantity}
            </span>
            <button 
              onClick={increment}
              className="p-3 text-foreground/70 hover:bg-muted transition-colors active:bg-muted/80"
              aria-label="Aumentar cantidad"
            >
              <Plus size={18} />
            </button>
          </div>
          
          <Button 
            className="flex-grow h-12 text-base shadow-none hover:shadow-sm transition-all"
            onClick={() => onAdd(product.id, quantity)}
          >
            <ShoppingBag className="mr-2" size={18} />
            Agregar al pedido
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
