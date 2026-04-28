import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrder } from "@/lib/order-context";

const pricingTiers = [
  { quantity: 1, price: 12, label: "1 galleta" },
  { quantity: 4, price: 35, label: "4 galletas" },
  { quantity: 6, price: 50, label: "6 galletas" },
];

const products = [
  {
    id: "Chocolate amargo",
    name: "Galleta de chocolate amargo",
    description:
      "Nuestra receta insignia. Masa suave con trozos grandes de chocolate amargo fundido, un toque de sal en escamas y una textura perfecta.",
    image: "/images/product-choco.png",
  },
  {
    id: "Confeti",
    name: "Galleta con confeti comestible",
    description:
      "Una celebración en cada bocado. Masa de vainilla y mantequilla premium, llena de confeti colorido y una textura suave inigualable.",
    image: "/images/product-confeti.png",
  },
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
            <ProductCard
              key={product.id}
              product={product}
              onAdd={handleAdd}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  onAdd,
  index,
}: {
  product: { id: string; name: string; description: string; image: string };
  onAdd: (product: string, quantity: number) => void;
  index: number;
}) {
  const [selectedTier, setSelectedTier] = useState(pricingTiers[0]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-card rounded-2xl overflow-hidden border shadow-sm group hover:shadow-md transition-shadow flex flex-col"
    >
      <div className="aspect-square overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full font-medium shadow-sm">
          desde $12 MXN
        </div>
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <h3 className="font-serif text-2xl font-bold mb-3">{product.name}</h3>
        <p className="text-foreground/70 font-light mb-6 flex-grow">
          {product.description}
        </p>

        <div className="mb-6">
          <p className="text-sm font-medium text-foreground/60 mb-3 uppercase tracking-wider">
            Elige tu paquete
          </p>
          <div className="grid grid-cols-3 gap-2">
            {pricingTiers.map((tier) => {
              const isActive = selectedTier.quantity === tier.quantity;
              return (
                <button
                  key={tier.quantity}
                  type="button"
                  onClick={() => setSelectedTier(tier)}
                  className={`rounded-lg border p-3 text-center transition-all ${
                    isActive
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                  aria-pressed={isActive}
                >
                  <div className="font-serif text-lg font-bold">
                    {tier.quantity}
                  </div>
                  <div className="text-xs text-foreground/60 leading-tight mt-0.5">
                    {tier.quantity === 1 ? "galleta" : "galletas"}
                  </div>
                  <div className="text-sm font-medium mt-1">
                    ${tier.price}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <Button
          className="w-full h-12 text-base shadow-none hover:shadow-sm transition-all mt-auto"
          onClick={() => onAdd(product.id, selectedTier.quantity)}
        >
          <ShoppingBag className="mr-2" size={18} />
          Agregar al pedido — ${selectedTier.price}
        </Button>
      </div>
    </motion.div>
  );
}
