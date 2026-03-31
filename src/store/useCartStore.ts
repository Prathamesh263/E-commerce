import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Product } from "@/lib/data";

export interface CartItem {
  id: string; // Unique ID for cart item
  productId: string;
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
  customization?: {
    text?: string;
    image?: string;
    designData?: any; // JSON representation of Fabric canvas
  };
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (newItem) => {
        set((state) => {
          // Check if identical item exists (same product, size, color, and no customization)
          const existingItem = state.items.find(
            (i) =>
              i.productId === newItem.productId &&
              i.selectedSize === newItem.selectedSize &&
              i.selectedColor.name === newItem.selectedColor.name &&
              !i.customization && !newItem.customization
          );

          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.id === existingItem.id
                  ? { ...i, quantity: i.quantity + newItem.quantity }
                  : i
              ),
            };
          }

          return {
            items: [
              ...state.items,
              { ...newItem, id: Math.random().toString(36).substring(7) },
            ],
          };
        });
      },
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
          ),
        })),
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + (item.product.price + (item.customization ? 15 : 0)) * item.quantity,
          0
        );
      },
    }),
    {
      name: "ecommerce-cart",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
