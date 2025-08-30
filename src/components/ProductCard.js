import React from "react";

const ProductCard = ({ product, addToCart }) => (
  <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0", width: "100%", boxSizing: "border-box", borderRadius: "8px", background: "#fff" }}>
    <img src={product.image} alt={product.name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "6px" }} />
    <h3>{product.name}</h3>
    <p>Price: ₹{product.price}</p>
    <button onClick={() => addToCart(product)}>Add to Cart</button>
  </div>
);

export default ProductCard;