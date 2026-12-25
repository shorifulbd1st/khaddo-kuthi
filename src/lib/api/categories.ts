import { mockCategories } from "@/lib/mock/categories";
import type { Category } from "@/types";

// Mock data for now. Swap the body for GET /categories when the backend is ready.
export async function getCategories(): Promise<Category[]> {
  return mockCategories;
}
