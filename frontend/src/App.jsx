import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Home from "./components/Home";
import NotFound from "./components/NotFound";
import { ToastContainer } from "react-toastify";
import Register from "./components/auth/Register";
import Login from "./components/auth/login";
import CheckoutSuccess from "./components/CheckoutSuccess";
import Dashboard from "./components/admin/Dashboard";
import Products from "./components/admin/Products";
import Summary from "./components/admin/Summary";
import CreateProduct from "./components/admin/CreateProduct";
import ProductsLists from "./components/admin/list/ProductsLists";
import Users from "./components/admin/Users";
import Orders from "./components/admin/Order";
import Product from "./components/Details/Products";
import UserProfile from "./components/Details/UserProfile";
import Order from "./components/Details/Orders";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ShopNow from "./components/ShopNow";

function App() {
  return (
    <>
      <div className="app-container">
        <BrowserRouter>
          <ToastContainer />
          <Navbar />
          <ScrollToTop />
          <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ShopNow />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout-success" element={<CheckoutSuccess />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/order/:id" element={<Order />} />
            <Route path="/user/:id" element={<UserProfile />} />
            <Route path="/admin" element={<Dashboard />}>
              <Route path="products" element={<Products />}>
                <Route index element={<ProductsLists />} />
                <Route path="create-product" element={<CreateProduct />} />
              </Route>
              <Route path="summary" element={<Summary />} />
              <Route path="users" element={<Users />} />
              <Route path="orders" element={<Orders />} />
            </Route>
            <Route path="/not-found" element={<NotFound />} />

            {/* Catch-all route for unknown paths */}
            <Route path="*" element={<Navigate to="/not-found" />} />
          </Routes>
          </div>
          <Footer />
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
