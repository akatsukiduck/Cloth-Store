import Nav from "../Nav";

const Information = () => {
  return (
    <div className="bg-zinc-950 min-h-screen text-white">
      <Nav />
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        <h1 className="text-6xl font-bold tracking-tighter mb-10">Our Story</h1>
        <div className="prose prose-invert text-lg text-zinc-300">
          <p>Fashion Cats was born from the belief that clothing should be more than fabric — it should be an extension of your personality.</p>
          {/* Add more content, about, FAQ, etc. */}
        </div>
      </div>
    </div>
  );
};

export default Information;