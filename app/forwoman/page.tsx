"use client";
import Nav from "../Nav";
import { productsList } from "../products";   // Import from Products.tsx

const ForWomen = () => {
  const menProducts = productsList.filter(product => !product.isman);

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

      {/* Hero */}
      <div className="relative h-screen flex items-center pt-20">
        <div className="absolute inset-0 bg-[url('https://i.pinimg.com/736x/a8/90/47/a890472801ab521487d4f3e64f934a0c.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <div className="uppercase tracking-[4px] text-pink-400 text-sm mb-4">FOR WOMEN • 2026</div>
            
            <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none mb-6">
              ELEGANCE.<br />
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-white bg-clip-text text-transparent">UNAPOLOGETIC.</span>
            </h1>

            <p className="text-2xl text-zinc-300 mb-10">
              Bold femininity. Effortless confidence. Fashion that speaks before you do.
            </p>

            <div className="flex gap-5">
              <button className="bg-white text-black px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-white/90 transition flex items-center gap-3">
                Shop Collection
                <span>→</span>
              </button>
              <button className="border border-white/30 px-8 py-4 rounded-2xl hover:bg-white/10 transition">
                Explore Looks
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="border-b border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-sm uppercase tracking-widest">
          <div>65,000+ Fierce Women</div>
          <div>Free Shipping Over $150</div>
          <div>30-Day Return Policy</div>
        </div>
      </div>

      {/* Featured Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-5xl font-bold tracking-tight">Must-Have Pieces</h2>
          <a href="#" className="text-pink-400 hover:text-pink-300 flex items-center gap-2 group">
            Shop All <span className="group-hover:translate-x-1 transition">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Large Card */}
          <div className="lg:col-span-8 rounded-3xl overflow-hidden group relative h-[520px] border border-white/10">
            <img 
              src="https://i.pinimg.com/736x/09/6a/0a/096a0a48c88f62db1c30c02f3c77c810.jpg" 
              alt="Women's Fashion"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            
            <div className="absolute bottom-8 left-8 right-8">
              <div className="text-4xl font-bold mb-2">Power Dressing 2.0</div>
              <p className="text-zinc-300 mb-6">Silk, leather &amp; attitude</p>
              <button className="bg-white text-black px-8 py-3.5 rounded-2xl font-medium hover:bg-pink-500 hover:text-white transition">
                Shop Now
              </button>
            </div>
          </div>

          {/* Side Cards */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex-1 rounded-3xl overflow-hidden group relative border border-white/10">
              <img 
                src="https://i.pinimg.com/736x/8c/3d/7b/8c3d7bb52e580d18bc2c4146c25136d1.jpg" 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-3xl font-semibold">Dresses</h3>
                <p className="text-sm text-zinc-400">Make every entrance count</p>
              </div>
            </div>

            <div className="flex-1 rounded-3xl overflow-hidden group relative border border-white/10">
              <img 
                src="https://i.pinimg.com/736x/09/6a/0a/096a0a48c88f62db1c30c02f3c77c810.jpg" 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-3xl font-semibold">Statement Tops</h3>
                <p className="text-sm text-zinc-400">Turn heads daily</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="text-5xl font-bold my-8 tracking-tight">Woman Products</h2>
          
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

export default ForWomen;