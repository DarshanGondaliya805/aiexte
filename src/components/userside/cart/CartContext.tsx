import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface Plan {
  highlight: import("react/jsx-runtime").JSX.Element;
  description: ReactNode;
  features: any;
  id: number;
  name: string;
  price: number;
}

interface CartContextType {
  cart: Plan | null;
  addToCart: (plan: Plan) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<Plan | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) setCart(JSON.parse(stored));
  }, []);

  const addToCart = (plan: Plan) => {
    setCart(plan);
    localStorage.setItem("cart", JSON.stringify(plan));
  };

  const clearCart = () => {
    setCart(null);
    localStorage.removeItem("cart");
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext)!;