import Nav from "../Nav";

const Shop = () => {
  return (
    <div className="bg-zinc-950 min-h-screen text-white">
      <Nav />
      <div className="max-w-7xl mx-auto px-6 pt-32">
        <h1 className="text-6xl font-bold tracking-tighter">Shop All</h1>
        <p className="text-zinc-400">Discover everything Fashion Cats has to offer.</p>
        {/* You can import and use your Products component here */}
      </div>
    </div>
  );
};

export default Shop;