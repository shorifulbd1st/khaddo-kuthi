import type { OrderRequest } from "@/types";

/** Turn on once createOrder really sends orders. Until then the pages say so. */
export const ORDERS_ARE_LIVE = false;

// Pretends to send the order. Swap the body for POST /orders when the backend is ready.
export async function createOrder(order: OrderRequest): Promise<{ id: string }> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (order.items.length === 0) throw new Error("The order has no items");
  return { id: `TEST-${String(Date.now()).slice(-6)}` };
}
