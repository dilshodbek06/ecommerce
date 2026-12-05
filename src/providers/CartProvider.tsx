import type { CartItem, Product } from "@/types";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { toast } from "react-toastify";

type ContextType = {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  increase: (productId: number) => void;
  decrease: (productId: number) => void;
  removeItem: (productId: number) => void;
};

const CartContext = createContext<ContextType | undefined>(undefined);

const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(
    localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart")!)
      : [],
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product, quantity: number) => {
    const currentItem = cart.find((c) => c.id === product.id);
    if (currentItem) {
      // agar bo'lsa quantity oshadi
      currentItem.quantity++;
      setCart([...cart]);
    } else {
      // agar bo'lmasa yangi qo'shiladi
      setCart([...cart, { ...product, quantity: quantity }]);
    }
    toast.success("Savatga qo'shildi");
  };

  const increase = (productId: number) => {
    const currentItem = cart.find((c) => c.id === productId);
    if (!currentItem) {
      return;
    }
    currentItem.quantity++;
    setCart([...cart]);
  };

  const decrease = (productId: number) => {
    const currentItem = cart.find((c) => c.id === productId);
    if (!currentItem) {
      return;
    }
    if (currentItem.quantity > 1) {
      currentItem.quantity--;
      setCart([...cart]);
    } else {
      setCart(cart.filter((c) => c.id !== productId));
    }
  };

  const removeItem = (productId: number) => {
    setCart(cart.filter((c) => c.id !== productId));
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, increase, decrease, removeItem }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;

export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("context Error");
  }
  return context;
};
