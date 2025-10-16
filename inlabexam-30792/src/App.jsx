import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [cart, setCart] = useState([]);

  // Track screen size for responsiveness
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Sample product data
  const products = [
    { id: 1, name: "Smartphone", price: 25000, image: "https://via.placeholder.com/150" },
    { id: 2, name: "Headphones", price: 2000, image: "https://via.placeholder.com/150" },
    { id: 3, name: "Laptop", price: 55000, image: "https://via.placeholder.com/150" },
    { id: 4, name: "Smartwatch", price: 5000, image: "https://via.placeholder.com/150" },
  ];

  // Add item to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="container">
      <h1 className="title">🛒 E-Commerce Web App</h1>

      <div className="cart-info">
        <p>🛍️ Items in Cart: {cart.length}</p>
      </div>

      <div className={isMobile ? "vertical" : "horizontal"}>
        {products.map((product) => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
