import { createContext, useContext } from "react";

export type CartItem = {
  id: string;
  title: string;
  category: "service" | "course";
  price: string;
  priceValue: number;
  duration?: string;
  imageSrc: string;
  imageAlt?: string;
  description?: string;
  quantity: number;
};

export type CartContextType = {
  items: CartItem[];
  isOpen: boolean;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setIsOpen: (open: boolean) => void;
  totalCount: number;
  subtotal: number;
  lastAddedItem: CartItem | null;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
