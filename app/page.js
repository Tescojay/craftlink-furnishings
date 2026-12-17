
"use client";

import { useMemo, useState } from "react";

const products = [
  {
    id: 1,
    name: "The Royal Comfort Sofa",
    category: "Living Room",
    price: 850000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Modern Oak Dining Set",
    category: "Dining",
    price: 650000,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=900",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Luxury Bedroom Collection",
    category: "Bedroom",
    price: 1200000,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
    tag: "Premium",
  },
  {
    id: 4,
    name: "Designer Accent Chair",
    category: "Living Room",
    price: 280000,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900",
    tag: "New Arrival",
  },
  {
    id: 5,
    name: "Contemporary Office Chair",
    category: "Office",
    price: 195000,
    image: "https://images.unsplash.com/photo-1505843490701-5be5d0b7b2f1?w=900",
    tag: "Modern",
  },
  {
    id: 6,
    name: "Minimalist Coffee Table",
    category: "Living Room",
    price: 175000,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900",
    tag: "Elegant",
  },
];

const categories = ["All", "Living Room", "Bedroom", "Dining", "Office"];

export default function HomePage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const money = (amount) =>
    "₦" + amount.toLocaleString("en-NG");

  function addToCart(product) {
    setCart((current) => [...current, product]);
  }

  return (
    <main className="min-h-screen bg-[#f8f6f1] text-[#24231f]">

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-[#171717] text-white border-b border-yellow-600/30">
        <div className="max-w-7xl mx-auto px-5 py-5 flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="text-xl md:text-2xl font-bold tracking-wide">
            CRAFTLINK <span className="text-[#d6b46a]">FURNISHINGS</span>
          </a>

          <nav className="hidden lg:flex gap-8 text-sm text-gray-300">
            <a href="/" className="hover:text-[#d6b46a]">Home</a>
            <a href="#collections" className="hover:text-[#d6b46a]">Collections</a>
            <a href="#products" className="hover:text-[#d6b46a]">Shop</a>
            <a href="#about" className="hover:text-[#d6b46a]">About</a>
            <a href="#sellers" className="hover:text-[#d6b46a]">Become a Seller</a>
          </nav>

          <div className="flex items-center gap-4 text-sm">
            <a href="/auth" className="hover:text-[#d6b46a]">
              My Account
            </a>
            <a href="#products" className="bg-[#d6b46a] text-black px-4 py-2 rounded">
              Cart ({cart.length})
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-[540px] md:min-h-[650px] flex items-center bg-[#26221e]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(15,15,15,.88), rgba(15,15,15,.35)), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800')",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="max-w-2xl">
            <p className="text-[#d6b46a] tracking-[.3em] text-xs mb-6">
              THE ART OF BEAUTIFUL LIVING
            </p>

            <h1 className="text-4xl md:text-6xl font-serif leading-tight text-white mb-7">
              Discover Furniture That Defines Your Space.
            </h1>

            <p className="text-gray-200 text-base md:text-lg leading-8 mb-9">
              Explore exceptional furniture, discover talented makers,
              and bring timeless elegance into your home.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#products"
                className="bg-[#d6b46a] text-black px-8 py-4 text-sm font-bold hover:bg-white transition"
              >
                EXPLORE COLLECTION
              </a>

              <a
                href="#sellers"
                className="border border-white text-white px-8 py-4 text-sm hover:bg-white hover:text-black transition"
              >
                BECOME A SELLER
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-7 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="font-semibold">Exceptional Craftsmanship</p>
            <p className="text-gray-500 text-sm mt-1">Furniture made with care</p>
          </div>
          <div>
            <p className="font-semibold">Discover Local Makers</p>
            <p className="text-gray-500 text-sm mt-1">Shop talented Nigerian sellers</p>
          </div>
          <div>
            <p className="font-semibold">Style Meets Comfort</p>
            <p className="text-gray-500 text-sm mt-1">Beautiful spaces start here</p>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section id="collections" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-[#a17c36] tracking-[.25em] text-xs mb-3">
            EXPLORE OUR WORLD
          </p>
          <h2 className="text-3xl md:text-4xl font-serif">
            Shop By Collection
          </h2>
          <p className="text-gray-500 mt-3">
            Thoughtfully selected pieces for every corner of your home.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              name: "Living Room",
              image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
              category: "Living Room",
            },
            {
              name: "Bedroom",
              image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700",
              category: "Bedroom",
            },
            {
              name: "Dining",
              image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=700",
              category: "Dining",
            },
            {
              name: "Office",
              image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700",
              category: "Office",
            },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setCategory(item.category);
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="relative h-64 overflow-hidden group text-left"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition" />
              <h3 className="absolute bottom-6 left-6 text-white text-2xl font-serif">
                {item.name}
              </h3>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
            <div>
              <p className="text-[#a17c36] tracking-[.25em] text-xs mb-3">
                THE CRAFTLINK SELECTION
              </p>
              <h2 className="text-3xl md:text-4xl font-serif">
                Featured Furniture
              </h2>
            </div>

            <input
              type="search"
              placeholder="Search furniture..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 px-4 py-3 w-full md:w-72 outline-none focus:border-[#b18d4c]"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-5 mb-5">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`whitespace-nowrap px-5 py-2 text-sm border ${
                  category === item
                    ? "bg-[#171717] text-white border-[#171717]"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group">
                <div className="relative h-72 overflow-hidden bg-[#f0eee9]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-white px-3 py-2 text-xs">
                    {product.tag}
                  </span>
                </div>

                <div className="pt-5">
                  <p className="text-xs uppercase tracking-widest text-gray-500">
                    {product.category}
                  </p>
                  <h3 className="text-xl font-serif mt-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between gap-3 mt-4">
                    <p className="font-semibold">{money(product.price)}</p>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-[#171717] text-white px-5 py-3 text-xs hover:bg-[#a17c36] transition"
                    >
                      ADD TO CART
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="text-center text-gray-500 py-12">
              No furniture matches your search.
            </p>
          )}
        </div>
      </section>

      {/* SELLER SECTION */}
      <section id="sellers" className="bg-[#211e19] text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#d6b46a] tracking-[.25em] text-xs mb-4">
              GROW WITH CRAFTLINK
            </p>
            <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-6">
              Are You a Furniture Maker or Seller?
            </h2>
            <p className="text-gray-300 leading-8 mb-8">
              Bring your furniture business to a wider audience.
              Showcase your craftsmanship and connect with customers
              looking for exceptional furniture.
            </p>
            <a
              href="/auth"
              className="inline-block bg-[#d6b46a] text-black px-8 py-4 font-bold text-sm"
            >
              JOIN CRAFTLINK
            </a>
          </div>

          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
            alt="Elegant furniture interior"
            className="w-full h-80 object-cover"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-20 text-center">
        <p className="text-[#a17c36] tracking-[.25em] text-xs mb-4">
          OUR PHILOSOPHY
        </p>
        <h2 className="text-3xl md:text-4xl font-serif mb-6">
          More Than Furniture. A Better Way to Live.
        </h2>
        <p className="text-gray-600 leading-8">
          CraftLink Furnishings brings furniture lovers and talented
          furniture makers together. Our vision is to create a trusted
          marketplace where beautiful design, quality craftsmanship,
          and everyday comfort meet.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#171717] text-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-xl font-bold text-white mb-4">
              CRAFTLINK <span className="text-[#d6b46a]">FURNISHINGS</span>
            </h2>
            <p className="text-sm leading-7">
              A destination for exceptional furniture, inspired spaces,
              and talented makers.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <div className="flex flex-col gap-3 text-sm">
              <a href="#products">Shop Furniture</a>
              <a href="#collections">Collections</a>
              <a href="#sellers">Become a Seller</a>
              <a href="/auth">My Account</a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">CraftLink</h3>
            <p className="text-sm leading-7">
              Connecting customers with beautiful furniture and
              exceptional craftsmanship.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 text-center py-6 text-xs">
          © 2026 CraftLink Furnishings. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
