import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/pages/home";
import Products from "./components/pages/product";
import Cart from "./components/pages/cart";
import Login from "./components/pages/login";
import Signup from "./components/pages/signup";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <Router>
      {/* Navigation */}
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/products" style={{ marginRight: "10px" }}>Products</Link>
        <Link to="/cart" style={{ marginRight: "10px" }}>Cart ({cart.length})</Link>
        <Link to="/login" style={{ marginLeft: "10px" }}>Login</Link>
        <Link to="/signup" style={{ marginLeft: "10px" }}>Sign Up</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={<Cart cart={cart} removeFromCart={removeFromCart} clearCart={clearCart} />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
