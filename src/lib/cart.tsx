
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { CartItem, Product } from "./supabase";

type CartContextType = {
  items: CartItem[];
  addToCart: (
    product: Product,
    capacityOption: string,
    quantity?: number
  ) => void;
  removeItem: (index: number) => void;
  updateQuantity: (index: number, qty: number) => void;
  updateCapacity: (index: number, capacity: string) => void;
  clearCart: () => void;
  totalQuantity: number;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
};

const STORAGE_KEY = "stps-shopping-cart";

const CartContext = createContext<CartContextType>({
  items: [],
  addToCart: () => {},
  removeItem: () => {},
  updateQuantity: () => {},
  updateCapacity: () => {},
  clearCart: () => {},
  totalQuantity: 0,
  isOpen: false,
  setOpen: () => {},
});

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Restore cart items when the application loads.
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          const validItems = parsedCart.filter(
            (item): item is CartItem =>
              item &&
              typeof item === "object" &&
              item.product &&
              typeof item.product.id === "string" &&
              typeof item.capacityOption === "string" &&
              Number.isFinite(item.quantity) &&
              item.quantity >= 1
          );

          setItems(validItems);
        }
      }
    } catch (error) {
      console.error("Unable to restore shopping cart:", error);
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save cart changes to localStorage.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Unable to save shopping cart:", error);
    }
  }, [items, isLoaded]);

  const addToCart = (
    product: Product,
    capacityOption: string,
    quantity = 1
  ) => {
    const safeQuantity = Math.max(
      1,
      Math.floor(Number(quantity) || 1)
    );

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.capacityOption === capacityOption
      );

      if (existingIndex >= 0) {
        return prev.map((item, index) =>
          index === existingIndex
            ? {
                ...item,
                product,
                quantity: item.quantity + safeQuantity,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          product,
          capacityOption,
          quantity: safeQuantity,
        },
      ];
    });

    setOpen(true);
  };

  const removeItem = (index: number) => {
    setItems((prev) =>
      prev.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const updateQuantity = (index: number, qty: number) => {
    const safeQuantity = Math.max(
      1,
      Math.floor(Number(qty) || 1)
    );

    setItems((prev) =>
      prev.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, quantity: safeQuantity }
          : item
      )
    );
  };

  const updateCapacity = (index: number, capacity: string) => {
    setItems((prev) =>
      prev.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, capacityOption: capacity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeItem,
        updateQuantity,
        updateCapacity,
        clearCart,
        totalQuantity,
        isOpen,
        setOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
