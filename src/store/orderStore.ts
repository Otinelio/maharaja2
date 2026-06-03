import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderStatus = "pending" | "preparing" | "delivered";

export type Order = {
  id: string;
  table: string;
  customerName: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  timestamp: string;
  status: OrderStatus;
};

type OrderState = {
  orders: Order[];
  add: (o: Omit<Order, "id" | "timestamp" | "status">) => Order;
  setStatus: (id: string, status: OrderStatus) => void;
  clear: () => void;
};

export const useOrders = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      add: (o) => {
        const order: Order = {
          ...o,
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
          status: "pending",
        };
        set((s) => ({ orders: [order, ...s.orders] }));
        return order;
      },
      setStatus: (id, status) => set((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)) })),
      clear: () => set({ orders: [] }),
    }),
    { name: "maharaja-orders" }
  )
);
