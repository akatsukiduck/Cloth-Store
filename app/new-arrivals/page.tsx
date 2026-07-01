import Nav from "../Nav";

const NewArrivals = () => {
  return (
    <div className="bg-zinc-950 min-h-screen text-white">
      <Nav />
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <h1 className="text-6xl font-bold tracking-tighter mb-4">New Arrivals</h1>
        <p className="text-xl text-zinc-400 mb-12">Fresh drops every week. Be the first.</p>
        {/* Add Products component here later */}
        <div className="text-center py-20 text-zinc-500">
          Product grid coming soon...
        </div>
      </div>
    </div>
  );
};

export default NewArrivals;