"use client";

import Nav from "./Nav";
import Body from "./Body";
import Products from "./products";

const Page = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-x-hidden">
      <Nav />
      <Body />
      
      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-6xl font-bold tracking-tighter">Latest Drops</h2>
          <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2 group">
            View All 
            <span className="group-hover:translate-x-1 transition">→</span>
          </a>
        </div>
        <Products />
      </div>
    </div>
  );
};

export default Page;