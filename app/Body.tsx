const Body = () => {
  return (
    <div className="relative h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-[url('https://i.pinimg.com/736x/a8/90/47/a890472801ab521487d4f3e64f934a0c.jpg')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm tracking-widest border border-white/20">
            NEW SEASON • SUMMER 2026
          </div>

          <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none">
            DRESS LIKE<br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              YOU MEAN IT
            </span>
          </h1>

          <p className="text-2xl text-zinc-300 max-w-md">
            Premium streetwear meets feline elegance. Discover pieces that turn heads.
          </p>

          <div className="flex gap-5">
            <button className="bg-white text-black px-10 py-4 rounded-2xl font-semibold hover:bg-white/90 transition text-lg flex items-center gap-3 group">
              Shop Now
              <span className="group-hover:translate-x-2 transition">→</span>
            </button>
            <button className="border border-white/30 px-8 py-4 rounded-2xl hover:bg-white/5 transition">
              Watch Film
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;