import { Route, Routes } from "react-router-dom";
import Admin from "./pages/admin/Admin";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminProducts from "./pages/admin/AdminProducts";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import { ToastContainer } from "react-toastify";
import AuthProvider from "./providers/AuthProvider";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import WishlistProvider from "./providers/WishlistProvider";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import CartProvider from "./providers/CartProvider";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Routes>
            <Route path="/admin" element={<Admin />}>
              {/* admin sahifalar */}
              <Route path="categories" element={<AdminCategories />} />
              <Route path="products" element={<AdminProducts />} />
            </Route>

            {/* users sahifalar */}
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />
            {/* auth sahifalar */}
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Routes>
          <ToastContainer autoClose={3000} position="top-right" />
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
