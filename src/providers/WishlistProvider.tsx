import { BASE_URL } from "@/helpers";
import type { Product, Wishlist } from "@/types";
import axios from "axios";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { toast } from "react-toastify";

type ContextType = {
  wishlist: Wishlist[];
  addToWishlist: (product: Product) => void;
};

const WishlistContext = createContext<ContextType | undefined>(undefined);

const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlist, setWishlist] = useState<Wishlist[]>([]);

  useEffect(() => {
    getUserWishlist();
  }, []);

  const getUserWishlist = async () => {
    try {
      const id = localStorage.getItem("token");
      const { data } = await axios.get(BASE_URL + "/wishlist", {
        params: {
          userId: id,
        },
      });
      console.log(data);
      setWishlist(data);
    } catch (error) {
      console.log(error);
    }
  };

  const addToWishlist = async (product: Product) => {
    try {
      const id = localStorage.getItem("token");
      if (!id) {
        toast.warning("Oldin ro'yhatdan o'ting");
        return;
      }
      const currentWishlist = wishlist.find((w) => w.product.id === product.id);
      if (currentWishlist) {
        // agar wishlistda bo'lsa o'chiramiz
        await axios.delete(BASE_URL + `/wishlist/${currentWishlist.id}`);
      } else {
        // agar wishlistda bo'lmasa qo'shamiz
        await axios.post(BASE_URL + "/wishlist", { product, userId: +id });
      }
      await getUserWishlist();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export default WishlistProvider;

export const useWishlistContext = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("context error");
  }
  return context;
};
