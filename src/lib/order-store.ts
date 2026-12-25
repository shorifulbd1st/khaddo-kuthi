import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartLine } from "@/lib/cart-store";
import { fullName, formatPrice } from "@/lib/product";
import { safeStorage } from "@/lib/safe-storage";

export type Customer = {
  name: string;
  phone: string;
  district: string;
  address: string;
};

export type PlacedOrder = Customer & {
  id: string;
  note?: string;
  lines: CartLine[];
  subtotal: number;
  delivery: number;
};

/** The order just placed, for the success page. Forgotten when the tab closes. */
export const useLastOrder = create<{
  order: PlacedOrder | null;
  setOrder: (order: PlacedOrder) => void;
}>()(
  persist((set) => ({ order: null, setOrder: (order) => set({ order }) }), {
    name: "khaddo-kuthi-last-order",
    version: 1,
    storage: createJSONStorage(() => safeStorage("sessionStorage")),
  }),
);

/** Delivery details kept on this device for the next order. */
export const useSavedCustomer = create<{
  customer: Customer | null;
  setCustomer: (customer: Customer) => void;
}>()(
  persist(
    (set) => ({
      customer: null,
      setCustomer: (customer) => set({ customer }),
    }),
    {
      name: "khaddo-kuthi-customer",
      version: 1,
      storage: createJSONStorage(() => safeStorage("localStorage")),
    },
  ),
);

export function orderMessage(order: PlacedOrder) {
  return [
    `New order ${order.id}`,
    ...order.lines.map(
      (line) =>
        `- ${fullName(line)} x ${line.qty} = ${formatPrice(line.price * line.qty)}`,
    ),
    `Delivery: ${formatPrice(order.delivery)}`,
    `Total: ${formatPrice(order.subtotal + order.delivery)} (cash on delivery)`,
    "",
    `Name: ${order.name}`,
    `Mobile: ${order.phone}`,
    `Address: ${order.address}, ${order.district}`,
    ...(order.note ? [`Note: ${order.note}`] : []),
  ].join("\n");
}
