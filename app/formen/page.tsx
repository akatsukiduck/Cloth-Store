"use client";
import Nav from "../Nav";
import { productsList } from "../products";   // Import from Products.tsx

const ForMen = () => {
  // Filtering for Men
  const menProducts = productsList.filter(product => product.isman);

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

    setTimeout(() => {
        window.dispatchEvent(new Event('storage'));
    }, 100);
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      <Nav />

      {/* Hero Section */}
      <div className="relative h-screen flex items-center pt-20">
        <div className="absolute inset-0 bg-[url('https://i.pinimg.com/736x/8c/3d/7b/8c3d7bb52e580d18bc2c4146c25136d1.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <div className="uppercase tracking-[4px] text-blue-400 text-sm mb-4">FOR MEN • 2026</div>
            
            <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none mb-6">
              POWERFUL.<br />
              <span className="bg-gradient-to-r from-blue-400 to-white bg-clip-text text-transparent">TIMELESS.</span>
            </h1>

            <p className="text-2xl text-zinc-300 mb-10">
              Street-ready silhouettes. Premium fabrics. Designed for the modern man who moves different.
            </p>

            <div className="flex gap-5">
              <button className="bg-white text-black px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-white/90 transition flex items-center gap-3">
                Shop the Collection
                <span>→</span>
              </button>
              <button className="border border-white/30 px-8 py-4 rounded-2xl hover:bg-white/10 transition">
                Watch Campaign
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="border-b border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-sm uppercase tracking-widest">
          <div>80,000+ Happy Kings</div>
          <div>Free Shipping Over $150</div>
          <div>30-Day Return Policy</div>
        </div>
      </div>

      {/* Featured Grid - unchanged */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-5xl font-bold tracking-tight">Signature Pieces</h2>
          <a href="#" className="text-blue-400 hover:text-blue-300 flex items-center gap-2 group">
            Explore All <span className="group-hover:translate-x-1 transition">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Large Hero Card */}
          <div className="lg:col-span-8 rounded-3xl overflow-hidden group relative h-[520px] border border-white/10">
            <img 
              src="https://imgs.search.brave.com/O0kikm1bLAkpYUbc65WnwBlkEWA-YcJ_Zwgq-toeUAs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0aWMudmVjdGVlenkuY29tL3N5c3RlbS9yZXNvdXJjZXMvdGh1bWJuYWlscy8wMTEvMDE0Lzc2Ni9zbWFsbC90d28tZmFzaGlvbi1ibGFjay1tZW4tZmFzaGlvbmFibGUtcG9ydHJhaXQtb2YtYWZyaWNhbi1hbWVyaWNhbi1tYWxlLW1vZGVscy13ZWFyLXN1aXQtY29hdC1hbmQtaGF0LXBob3RvLmpwZw" 
              alt="Men's Fashion"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            
            <div className="absolute bottom-8 left-8 right-8">
              <div className="text-4xl font-bold mb-2">Tailored Rebellion</div>
              <p className="text-zinc-300 mb-6">Oversized blazers meet street edge</p>
              <button className="bg-white text-black px-8 py-3.5 rounded-2xl font-medium hover:bg-blue-500 hover:text-white transition">
                Shop Now
              </button>
            </div>
          </div>

          {/* Side Cards */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex-1 rounded-3xl overflow-hidden group relative border border-white/10">
              <img 
                src="https://i.pinimg.com/736x/09/6a/0a/096a0a48c88f62db1c30c02f3c77c810.jpg" 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-3xl font-semibold">Leather Jackets</h3>
                <p className="text-sm text-zinc-400">Built to last</p>
              </div>
            </div>

            <div className="flex-1 rounded-3xl overflow-hidden group relative border border-white/10">
              <img 
                src="https://i.pinimg.com/736x/8c/3d/7b/8c3d7bb52e580d18bc2c4146c25136d1.jpg" 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-3xl font-semibold">Premium Denim</h3>
                <p className="text-sm text-zinc-400">Raw &amp; refined</p>
              </div>
            </div>
          </div>
        </div>

        {/* Man Products Section with Filtering */}
        <div className="mt-16">
          <h2 className="text-5xl font-bold my-8 tracking-tight">Man Products</h2>
          
          <div className="flex gap-5 flex-wrap">
            {menProducts.length > 0 ? (
              menProducts.map((product) => (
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
                      <button
                        onClick={() => HandleBag(product)}
                        className="bg-white text-black px-8 py-3 rounded-2xl font-medium hover:bg-blue-500 hover:text-white transition-all active:scale-95"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <h1 className="text-2xl text-zinc-400">NO data found</h1>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForMen;