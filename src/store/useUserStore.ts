import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CartItem } from "./useCartStore";

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: "Processing" | "Shipped" | "Delivered";
  address: {
    fullName: string;
    street: string;
    city: string;
    zipCode: string;
    country: string;
  };
}

interface UserState {
  wishlist: string[]; // Product IDs
  orders: Order[];
  toggleWishlist: (productId: string) => void;
  addOrder: (order: Omit<Order, "id" | "date" | "status">) => Order;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      wishlist: [],
      orders: [],
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),
      addOrder: (orderData) => {
        const newOrder: Order = {
          ...orderData,
          id: `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
          date: new Date().toISOString(),
          status: "Processing",
        };
        set((state) => ({
          orders: [newOrder, ...state.orders],
        }));
        return newOrder;
      },
    }),
    {
      name: "ecommerce-user",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
