import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, CheckCircle2, MessageCircle } from "lucide-react";
import { toast } from "sonner";

import { useOrder } from "@/lib/order-context";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  phone: z.string().regex(/^[0-9]{10}$/, { message: "Ingresa un número válido de 10 dígitos." }),
  email: z.string().email({ message: "Ingresa un correo electrónico válido." }),
  product: z.string().min(1, { message: "Por favor selecciona un producto." }),
  quantity: z.coerce.number().min(1, { message: "La cantidad mínima es 1." }).max(99),
  deliveryDate: z.date({ required_error: "Selecciona una fecha de entrega." }),
  comments: z.string().optional(),
});

export default function OrderForm() {
  const { order } = useOrder();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      product: "",
      quantity: 1,
      comments: "",
    },
  });

  useEffect(() => {
    if (order.product && order.trigger > 0) {
      form.setValue("product", order.product);
      form.setValue("quantity", order.quantity);
    }
  }, [order.trigger, order.product, order.quantity, form]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
    toast.success("¡Pedido confirmado!", {
      description: "Nos pondremos en contacto contigo pronto.",
      icon: <CheckCircle2 className="text-green-500" />,
    });
    form.reset();
  };

  const handleWhatsApp = () => {
    const values = form.getValues();
    
    // Basic validation before generating WhatsApp link
    if (!values.name || !values.product) {
      toast.error("Por favor completa al menos nombre y producto", {
        description: "Necesitamos estos datos para crear el mensaje."
      });
      return;
    }

    const dateStr = values.deliveryDate ? format(values.deliveryDate, 'dd/MM/yyyy', { locale: es }) : 'Por definir';
    
    const message = `¡Hola Galletas Harvey! 🍪%0A%0AMe gustaría hacer un pedido:%0A%0A*Nombre:* ${values.name}%0A*Producto:* ${values.product}%0A*Cantidad:* ${values.quantity}%0A*Fecha de entrega:* ${dateStr}%0A*Comentarios:* ${values.comments || 'Ninguno'}`;
    
    // TODO: Replace with real WhatsApp number
    const waUrl = `https://wa.me/5215555555555?text=${message}`;
    window.open(waUrl, '_blank');
  };

  return (
    <section id="pedidos" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Haz tu pedido
          </h2>
          <p className="text-lg text-foreground/70 font-light">
            Completa el formulario y asegura tus galletas recién horneadas.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card border shadow-xl rounded-2xl p-6 md:p-10"
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre completo</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej. Ana Martínez" {...field} className="bg-background" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Teléfono</FormLabel>
                      <FormControl>
                        <Input placeholder="55 0000 0000" type="tel" {...field} className="bg-background" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Correo electrónico</FormLabel>
                      <FormControl>
                        <Input placeholder="ana@ejemplo.com" type="email" {...field} className="bg-background" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="deliveryDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col pt-2 md:pt-0">
                      <FormLabel className="mb-1 md:mb-2">Fecha de entrega</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal bg-background",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP", { locale: es })
                              ) : (
                                <span>Selecciona una fecha</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date < new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="product"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Producto</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background">
                            <SelectValue placeholder="Selecciona el sabor" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Chocolate amargo">Galleta de chocolate amargo</SelectItem>
                          <SelectItem value="Confeti">Galleta con confeti</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cantidad</FormLabel>
                      <FormControl>
                        <Input type="number" min={1} max={99} {...field} className="bg-background" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="comments"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Comentarios o especificaciones (opcional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Ej. Dedicatoria para regalo, restricciones de horario..." 
                        className="resize-none bg-background min-h-[100px]" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button type="submit" size="lg" className="w-full sm:w-1/2 h-14 text-base">
                  Confirmar pedido
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="lg" 
                  className="w-full sm:w-1/2 h-14 text-base border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 hover:text-[#25D366]"
                  onClick={handleWhatsApp}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Pedir por WhatsApp
                </Button>
              </div>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}
