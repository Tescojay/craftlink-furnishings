
"use client";

import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Luxury Royal Sofa",
    category: "Living Room",
    price: 850000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900",
  },
  {
    id: 2,
    name: "Modern Dining Set",
    category: "Dining Room",
    price: 650000,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=900",
  },
  {
    id: 3,
    name: "Premium Bedroom Set",
    category: "Bedroom",
    price: 1200000,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
  },
  {
    id: 4,
    name: "Elegant Accent Chair",
    category: "Living Room",
    price: 280000,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900",
  },
];

export default function HomePage() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  function addToCart(product) {
    setCart((current) => [...current, product]);
  }

  return (
    <main className="min-h-screen bg-[#160d27] text-white">
      <header className="flex items-center justify-between px-6 py-5 border-b border-yellow-500/20">
        <h1 className="text-2xl font-bold text-yellow-400">
          CraftLink Furnishings
        </h1>
        <div className="flex gap-4 items-center">
          <a href="/auth" className="text-sm hover:text-yellow-400">
            My Account
          </a>
          <span className="text-yellow-400">Cart ({cart.length})</span>
        </div>
      </header>

      <section className="px-6 py-24 text-center bg-gradient-to-b from-[#38204f] to-[#160d27]">
        <p className="text-yellow-400 tracking-widest mb-4">
          LUXURY • COMFORT • STYLE
        </p>
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Furnish Your World With Elegance
        </h2>
        <p className="max-w-2xl mx-auto text-gray-300 mb-8">
          Discover beautiful, premium furniture designed to transform your
          home into a masterpiece.
        </p>
        <a
          href="#products"
          className="inline-block bg-yellow-400 text-black px-8 py-3 rounded-lg font-bold"
        >
          Explore Collection
        </a>
      </section>

      <section className="px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            ["Premium Quality", "Beautifully crafted furniture"],
            ["Elegant Designs", "Style that transforms your space"],
            ["Trusted Marketplace", "Shop with confidence"],
          ].map(([title, description]) => (
            <div key={title} className="p-6 rounded-xl bg-[#251638]">
              <h3 className="text-yellow-400 font-bold mb-2">{title}</h3>
              <p className="text-gray-300">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="px-6 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">
          Featured Collection
        </h2>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {["All", "Living Room", "Dining Room", "Bedroom"].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-2 rounded-full ${
                category === item
                  ? "bg-yellow-400 text-black"
                  : "bg-[#38204f] text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="bg-[#251638] rounded-xl overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-5">
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-yellow-400 my-3">
                  ₦{product.price.toLocaleString("en-NG")}
                </p>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-yellow-400 text-black py-3 rounded-lg font-bold"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="text-center px-6 py-16 bg-[#251638]">
        <h2 className="text-3xl font-bold mb-4">
          Create Your Dream Space
        </h2>
        <p className="text-gray-300 mb-6">
          Discover furniture that reflects your lifestyle.
        </p>
        <a
          href="/auth"
          className="inline-block bg-yellow-400 text-black px-8 py-3 rounded-lg font-bold"
        >
          Get Started
        </a>
      </section>

      <footer className="text-center p-8 text-gray-400">
        © 2026 CraftLink Furnishings. All rights reserved.
      </footer>
    </main>
  );
}
