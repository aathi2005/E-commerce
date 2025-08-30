Perfect 👍 Let’s build a **very simple e-commerce website frontend** with React.
We’ll keep it minimal: **Product list → Add to cart → View cart.**

---

## 🔹 Step 1: Setup React Project

Run this in terminal:

```bash
npx create-react-app ecommerce-site
cd ecommerce-site
npm start
```

---

## 🔹 Step 2: Project Structure

```
src/
 ┣ components/
 ┃ ┗ ProductCard.js
 ┣ pages/
 ┃ ┣ Home.js
 ┃ ┣ Products.js
 ┃ ┗ Cart.js
 ┣ App.js
 ┗ index.js
```

---

## 🔹 Step 3: Install Router

```bash
npm install react-router-dom
```

---

## 🔹 Step 4: Create ProductCard Component

`src/components/ProductCard.js`

```jsx
import React from "react";

export default function ProductCard({ product, addToCart }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "10px", margin: "10px" }}>
      <img src={product.image} alt={product.name} width="120" />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
```

---

## 🔹 Step 5: Products Page

`src/pages/Products.js`

```jsx
import React, { useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Products({ addToCart }) {
  const [products] = useState([
    { id: 1, name: "T-Shirt", price: 500, image: "https://via.placeholder.com/150" },
    { id: 2, name: "Shoes", price: 1200, image: "https://via.placeholder.com/150" },
    { id: 3, name: "Watch", price: 800, image: "https://via.placeholder.com/150" },
  ]);

  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: "flex" }}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}
```

---

## 🔹 Step 6: Cart Page

`src/pages/Cart.js`

```jsx
import React from "react";

export default function Cart({ cart, removeFromCart }) {
  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 ? <p>Cart is empty</p> : null}
      {cart.map((item) => (
        <div key={item.id} style={{ borderBottom: "1px solid #ddd", padding: "5px" }}>
          <p>{item.name} - ₹{item.price}</p>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
```

---

## 🔹 Step 7: Home Page

`src/pages/Home.js`

```jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Welcome to My E-Commerce Site</h1>
      <Link to="/products">Go to Products</Link>
    </div>
  );
}
```

---

## 🔹 Step 8: App.js with Routing & State

`src/App.js`

```jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <Router>
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/products" style={{ marginRight: "10px" }}>Products</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
      </Routes>
    </Router>
  );
}

export default App;
```

---

✅ That’s it — you now have a **basic React e-commerce frontend**:

* **Home Page** → Welcome text
* **Products Page** → Show products, add to cart
* **Cart Page** → View & remove items

---

👉 Do you want me to **extend this project** with things like **search, filters, and dummy checkout**, or keep it very minimal for now?
