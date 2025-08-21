"use client";

import axios from "axios";
import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  // Fetch cart data
  const fetchCart = async () => {
    try {
      const { data } = await axios("http://localhost:8080/cart");
      setCart(data);
    } catch (err) {
      console.log("Error fetching cart", err);
    }
  };

  // Remove item from cart
  const handleRemove = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/cart/${id}`);
      fetchCart(); 
      console.log("Product deleted successfully");
    } catch (err) {
      console.log("Deleting error", err);
    }
  };

  // Update quantity
  const handleUpdateQTY = async (id, type) => {
    try {
      let { data } = await axios.get(`http://localhost:8080/cart/${id}`);

      const updatedQty = type === "increment" ? data.quantity + 1 : data.quantity - 1;

  
     

      await axios.patch(`http://localhost:8080/cart/${id}`, { quantity: updatedQty });

      fetchCart(); 
    } catch (err) {
      console.log("Error updating quantity", err);
    }
  };

 
  // Total Price

  let totalprice=0
  cart.forEach((item)=>{
    totalprice += item.price * item.quantity
  })
    useEffect(() => {
    fetchCart();
  }, []);

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p className="empty-cart">Cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-details">
                  <h3>{item.title}</h3>
                  <p>${item.price || 1}</p>
                  <div className="cart-actions">
                    <button disabled={item.quantity === 1} onClick={() => handleUpdateQTY(item.id, "decrement")}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleUpdateQTY(item.id, "increment")}>+</button>
                    <button onClick={() => handleRemove(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-total ">
            <button style={{}}>Total price:${totalprice}</button>
            
          </div>
        </>
      )}
    </div>
  );
}
