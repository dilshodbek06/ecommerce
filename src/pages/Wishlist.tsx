import Header from "@/components/shared/Header";
import ProductCard from "@/components/shared/ProductCard";
import { BASE_URL } from "@/helpers";
import { useWishlistContext } from "@/providers/WishlistProvider";
import type { Category } from "@/types";
import axios from "axios";
import { useEffect, useState } from "react";

function Wishlist() {
  const { wishlist, addToWishlist } = useWishlistContext();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async () => {
    try {
      const { data } = await axios.get(BASE_URL + "/categories");
      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };

  const getCategoryName = (categoryId: number) => {
    const currentCategory = categories.find((item) => item.id === categoryId);
    if (!currentCategory) {
      return "Topilmadi";
    }
    return currentCategory.name;
  };

  return (
    <div>
      <Header />
      <div className="py-6 container mx-auto max-w-7xl grid gap-3 grid-cols-4">
        {wishlist.map((item) => (
          <ProductCard
            id={item.id}
            key={item.id}
            imageUrl={item.product.imagesUrl[0]}
            title={item.product.title}
            price={item.product.price}
            categoryName={getCategoryName(item.product.categoryId)}
            addToWishlist={() => addToWishlist(item.product)}
            isLiked={
              wishlist.filter((w) => w.product.id == item.product.id).length > 0
            }
          />
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
