"use client";
import { useRef, useState } from "react";
import { json } from "stream/consumers";
import { Product, CartItems } from "./types/cart";


const productsList = [
  { id:1, name:"Midnight Racer", price: 129, description:"Oversized Hoodie", isman: true, image: "https://i.pinimg.com/736x/09/6a/0a/096a0a48c88f62db1c30c02f3c77c810.jpg" },
  { id:2, name:"Neon Phantom", price: 89, description:"Cargo Pants", isman: true, image: "https://i.pinimg.com/736x/8c/3d/7b/8c3d7bb52e580d18bc2c4146c25136d1.jpg" },
  { id:3, name:"Velvet Shadow", price: 159, description:"Premium Jacket", isman: true, image: "https://i.pinimg.com/736x/09/6a/0a/096a0a48c88f62db1c30c02f3c77c810.jpg" },
  { id:4, name:"Velvet Shadow", price: 159, description:"Premium Jacket", isman: false, image: "https://i.pinimg.com/736x/09/6a/0a/096a0a48c88f62db1c30c02f3c77c810.jpg" },
  { id:5, name:"Velvet Shadow", price: 159, description:"Premium Jacket", isman: true, image: "https://i.pinimg.com/736x/09/6a/0a/096a0a48c88f62db1c30c02f3c77c810.jpg" },
  { id:6, name:"Velvet Shadow", price: 159, description:"Premium Jacket", isman: false, image: "https://i.pinimg.com/736x/09/6a/0a/096a0a48c88f62db1c30c02f3c77c810.jpg" },
  { id:7, name:"Velvet Shadow", price: 159, description:"Premium Jacket", isman: false, image: "https://i.pinimg.com/736x/09/6a/0a/096a0a48c88f62db1c30c02f3c77c810.jpg" },
];

const Products = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const HandleBag = (product: any) => {

    let cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const cartItem = { ...product, quantity: 1 };

    const existing = cart.find((item: any) => item.id === cartItem.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Force update for cart page
    setTimeout(() => {
        window.dispatchEvent(new Event('storage'));
    }, 100);
  };
  return (
    <div className="relative">
      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide scroll-smooth"
      >
        {productsList.map((product) => (
          <div 
            key={product.id}
            className="group min-w-[320px] snap-start bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-3"
          >
            <div className="relative h-80 overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute top-4 right-4 bg-black/70 px-4 py-1 rounded-full text-sm">
                New
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-2xl font-semibold">{product.name}</h3>
              <p className="text-zinc-400 mt-1">{product.description}</p>
              
              <div className="mt-6 flex justify-between items-end">
                <div>
                  <span className="text-3xl font-bold">${product.price}</span>
                </div>
                <button onClick={() => HandleBag(product)} className="bg-white text-black px-8 py-3 rounded-2xl font-medium hover:bg-blue-500 hover:text-white transition-all active:scale-95">
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
// Add this at the bottom of Products.tsx
export { productsList };
export default Products;