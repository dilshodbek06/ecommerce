import CartItem from "@/components/shared/CartItem";
import Checkout from "@/components/shared/Checkout";
import Header from "@/components/shared/Header";
import { useCartContext } from "@/providers/CartProvider";

function Cart() {
  const { cart, decrease, increase, removeItem } = useCartContext();

  if (cart.length <= 0) {
    return (
      <div className="h-screen">
        <Header />
        <div className="h-full flex items-center justify-center">
          <h1 className="text-5xl font-medium text-gray-600">Savat bo'sh</h1>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="py-6 container max-w-7xl mx-auto">
        <h1 className="font-medium text-4xl">Savat</h1>
        <div className="mt-4 flex">
          {/* CART ITEMS */}
          <div className="space-y-4 w-3/4">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                imageUrl={item.imagesUrl[0]}
                title={item.title}
                price={item.price}
                quantity={item.quantity}
                handleIncrease={() => increase(item.id)}
                handleDecrease={() => decrease(item.id)}
                handleRemoveItem={() => removeItem(item.id)}
              />
            ))}
          </div>
          {/* CHECKOUT */}
          <div className=" w-1/4">
            <Checkout />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
