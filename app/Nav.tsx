import Link from "next/link";

const Nav = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🐱</span>
                </div>
                <h1 className="text-4xl font-bold tracking-tighter bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
                    Fashion Cats
                </h1>
            </div>
        </Link>

        {/* Links */}
        <div className="flex gap-10 text-lg">
          <Link href="/new-arrivals" className="hover:text-blue-400 transition-colors">New Arrivals</Link>
          <Link href="/shop" className="hover:text-blue-400 transition-colors">Shop</Link>
          <Link href="/forwoman" className="hover:text-blue-400 transition-colors">Women</Link>
          <Link href="/formen" className="hover:text-blue-400 transition-colors">Men</Link>
          <Link href="/info" className="hover:text-blue-400 transition-colors">Stories</Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6">
          <div className="relative group">
            <input
              type="text"
              placeholder="Search pieces..."
              className="bg-zinc-900 border border-white/10 rounded-2xl pl-5 pr-12 py-3 w-80 focus:outline-none focus:border-blue-500 transition-all"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500">⌘K</span>
          </div>

          <button className="hover:scale-110 transition">
            <img width="28" height="28" src="https://img.icons8.com/ios-filled/50/ffffff/heart.png" alt="wishlist" />
          </button>
          
          <button className="hover:scale-110 transition relative">
            <img width="28" height="28" src="https://img.icons8.com/ios-filled/50/ffffff/shopping-bag.png" alt="cart" />
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full text-xs flex items-center justify-center">3</div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Nav;