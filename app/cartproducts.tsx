"use client";

import { useState, useEffect } from "react";
import { CartItems } from "./types/cart";

const CartProducts = () => {
    const [cart, setCart] = useState<CartItems[]>([]);

    useEffect(() => {
        try {
            const saved = localStorage.getItem("cart");
            
            if (saved) {
                const parsed = JSON.parse(saved);
                setCart(parsed);
            }
        } catch (err) {
            console.error("Error reading cart:", err);
        }
    }, []);
    useEffect(() => {
      const loadCart = () => {
          const saved = localStorage.getItem("cart");
          if (saved) setCart(JSON.parse(saved));
      };

      loadCart();

      // Listen for changes
      window.addEventListener('storage', loadCart);
      const interval = setInterval(loadCart, 500); // temporary

      return () => {
          window.removeEventListener('storage', loadCart);
          clearInterval(interval);
      };
    }, []);
    return (
        <div className="pt-30 max-w-4xl mx-auto px-6">
            <h1 className="text-4xl font-bold mb-10">Your Cart</h1>
            {cart.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                cart.map((product) => (
                    <div key={product.id} className="flex gap-6 bg-zinc-900 p-6 rounded-3xl mb-6">
                        <img src={product.image} alt="" className="w-32 h-32 object-cover rounded-xl" />
                        <div>
                            <h1 className="text-xl font-semibold">{product.name}</h1>
                            <p>{product.disc}</p>
                            <p className="text-2xl font-bold">${product.price}</p>
                            <p>Qty: {product.quantity}</p>
                        </div>
                    </div>
                ))
            )}
            {cart.length > 0? (
                <button>Get Items</button>
            ) : <></>}
        </div>
    );
};

export default CartProducts;