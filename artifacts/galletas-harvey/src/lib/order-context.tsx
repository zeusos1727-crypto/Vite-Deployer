import React, { createContext, useContext, useState, ReactNode } from "react";

type OrderState = {
  product: string;
  quantity: number;
  trigger: number;
};

type OrderContextType = {
  order: OrderState;
  addToOrder: (product: string, quantity: number) => void;
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [order, setOrder] = useState<OrderState>({
    product: "",
    quantity: 1,
    trigger: 0,
  });

  const addToOrder = (product: string, quantity: number) => {
    setOrder({
      product,
      quantity,
      trigger: Date.now(), // Unique value to trigger effect
    });
  };

  return (
    <OrderContext.Provider value={{ order, addToOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return context;
}
