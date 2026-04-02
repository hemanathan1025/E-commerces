import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import { useEffect, useState } from "react";
import Order from "./pages/Order";
import ProductDetail from "./components/ProductDelatil";
import Wishlist from "./pages/Wishlist";
import { useDispatch } from "react-redux";
import { setProducts } from "./redux/ProductSlice";
import { MockData } from "./assets/MockData";

function App() {
    const [order, SetOrder] = useState(null);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setProducts(MockData));
    }, [dispatch]);

    return (
        <BrowserRouter>
            <div className="relative min-h-screen overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.8),_transparent_65%)]" />
                <Navbar />

                <main className="relative z-10">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/shop" element={<Shop />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/wishlist" element={<Wishlist />} />
                        <Route path="/checkout" element={<Checkout SetOrder={SetOrder} />} />
                        <Route path="/order-confirmation" element={<Order order={order} />} />
                        <Route path="/product/:id" element={<ProductDetail />} />
                    </Routes>
                </main>

                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;
