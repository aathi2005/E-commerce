import React, { useState } from "react";
import ProductCard from "../ProductCard";

const Products = ({ addToCart }) => {
  const [products] = useState([
    { id: 1, name: "Money Plant", price: 100, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2MqNLZufPrfNuPufrzfBY2SCJaCT-y-VOEw&s" },
    { id: 2, name: "Joe's Plant", price: 200, image: "https://unlimitedgreens.com/cdn/shop/files/Bonsai15.jpg?v=1714810744" },
    { id: 3, name: "Lucky Bamboo", price: 300, image: "https://bhoomigardencentre.com/wp-content/uploads/2024/10/Lucky-Bamboo-in-Premium-Ceramic-Pot-5-300x300.jpg" },
    { id: 4, name: "Red nerve Plant", price: 100, image: "https://theaffordableorganicstore.com/cdn/shop/files/Chamaedorea-Elegans-Palm-Plant-Sapling-7.jpg?v=1744630010&width=500" },
    { id: 5, name: "Mphmi Plant", price: 200, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqJe6hBBL8mw9AgIkQAAF37NYUrIS1LqoXPPETj27O47KLjZvHZ-txgaraYGYR69nb2G4&usqp=CAU" },
    { id: 6, name: "Aglaonema Plant", price: 300, image: "https://4.imimg.com/data4/GL/TE/MY-34866043/aclonama-favourite-plants-500x500.jpg" },
    { id: 7, name: "Rosy Adenium Plant", price: 100, image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ2QVVttRz3QOh-zew8Qoh22d64aJgQWh9u2rzBb9cQM8JoXAfjX6Xc7SJHdzqxBo2wIKkYMxsO_5OTId5jj9HG6nkYZ7Oft3c2ev3CUf8UXZz_yvgxfbN8&usqp=CAc" },
    { id: 8, name: "Levender Plant", price: 200, image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRP4Ismit3wNNlVT-vfXdFsFoUGEwHUul5pf8LEVxkTLsjhQygV3HSPzEZrUuAeTSvQsDzmdraXP7qVADHiHkWlnhnLfTReuab8FBgwePGa2WHBVuCYXSNO&usqp=CAc" },
    { id: 9, name: "Bigreen Peace Lily", price: 300, image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQ9KhuXsr6rB3NFWsG71gdSG60cWSLm7UwsPeatZdHqdu1e5q_Ya6iByV5Sq-RLL5V-dlUB0AkE-5S6B4Uq7AzrQFDClg-3jcd6fy2rQpSnSGo4VbgipPtI&usqp=CAc" },
    { id: 10, name: "Levender Plant", price: 200, image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRP4Ismit3wNNlVT-vfXdFsFoUGEwHUul5pf8LEVxkTLsjhQygV3HSPzEZrUuAeTSvQsDzmdraXP7qVADHiHkWlnhnLfTReuab8FBgwePGa2WHBVuCYXSNO&usqp=CAc" },

  ]);
  return (
    <div>
      <h2>Products</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "flex-start"
        }}
      >
        {products.map((product) => (
          <div style={{ width: "250px" }} key={product.id}>
            <ProductCard product={product} addToCart={addToCart} />
          </div>
        ))}
      </div>
    </div>
  );
};
export default Products;