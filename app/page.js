
"use client";

import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Luxury Royal Sofa",
    category: "Living Room",
    price: 850000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700",
  },
  {
    id: 2,
    name: "Modern Dining Set",
    category: "Dining",
    price: 650000,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=700",
  },
  {
    id: 3,
    name: "Luxury Bedroom Bed",
    category: "Bedroom",
    price: 950000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700",
  },
  {
    id: 4,
    name: "Modern Office Chair",
    category: "Office",
    price: 180000,
    image: "https://images.unsplash.com/photo-1505843490701-5be5d6a7f0d4?w=700",
  },
];

export default function HomePage() {
  const [cart, setCart] = useState([]);
const [cartOpen, setCartOpen] = useState(false);

  function addToCart(product) {
    setCart([...cart, product]);
  }

  const formatPrice = (price) =>
    "₦" + price.toLocaleString("en-NG");

  return (
    <main className="min-h-screen bg-[#160d27] text-white">
      <header className="border-b border-yellow-600/30 px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-xl font-extrabold text-yellow-400 md:text-2xl">
            CraftLink Furnishings
          </h1>
          <div className="flex gap-3">
            <a href="/auth" className="rounded-lg border border-yellow-500 px-4 py-2 text-sm">
              My Account
            </a>
            <button
  onClick={() => setCartOpen(!cartOpen)}
  className="rounded-lg bg-yellow-500 px-4 py-2 font-bold text-purple-950"
>
  Cart ({cart.length})
</button>
          </div>
        </div>
      </header>

      <section className="px-5 py-20 text-center">
        <p className="mb-4 font-semibold uppercase tracking-[4px] text-yellow-400">
          Luxury Furniture Marketplace
        </p>
        <h2 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
          Make Your Home
          <span className="block text-yellow-400">Beautiful & Comfortable</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-gray-300">
          Discover premium furniture crafted for comfort, elegance and style.
          Shop quality furniture from trusted sellers.
        </p>
        <a href="#products" className="mt-8 inline-block rounded-lg bg-yellow-500 px-8 py-4 font-bold text-purple-950">
          Explore Furniture
        </a>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20" id="products">
        <div className="mb-8">
          <p className="font-semibold text-yellow-400">OUR COLLECTION</p>
          <h2 className="mt-2 text-3xl font-bold">Featured Furniture</h2>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-2xl border border-white/10 bg-[#241638]">
              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full object-cover"
              />
              <div className="p-5">
                <p className="text-sm text-yellow-400">{product.category}</p>
                <h3 className="mt-2 text-lg font-bold">{product.name}</h3>
                <p className="mt-3 text-xl font-extrabold text-yellow-400">
                  {formatPrice(product.price)}
                </p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-5 w-full rounded-lg bg-yellow-500 py-3 font-bold text-purple-950 hover:bg-yellow-400"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-yellow-600/20 px-5 py-12 text-center">
        <h2 className="text-2xl font-bold text-yellow-400">
          Become a CraftLink Seller
        </h2>
        <p className="mt-3 text-gray-300">
          Join our marketplace and showcase your furniture to customers.
        </p>
        <a href="/auth" className="mt-6 inline-block rounded-lg border border-yellow-500 px-7 py-3 font-bold">
          Get Started
        </a>
      </section>{cartOpen && (
  <div className="fixed inset-0 z-50 flex justify-end bg-black/70">
    <div className="h-full w-full max-w-md overflow-y-auto bg-[#241638] p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-yellow-400">
          Your Shopping Cart
        </h2>
        <button
          onClick={() => setCartOpen(false)}
          className="text-2xl"
        >
          ×
        </button>
      </div>

      {cart.length === 0 ? (
        <p className="mt-10 text-gray-300">
          Your cart is empty.
        </p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="mt-6 flex justify-between gap-3 border-b border-white/20 pb-4">
              <div>
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-yellow-400">
                  {formatPrice(item.price)}
                </p>
              </div>
              <button
                onClick={() =>
                  setCart(cart.filter((_, i) => i !== index))
                }
                className="text-red-400"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-8 flex justify-between text-xl font-bold">
            <span>Total</span>
            <span className="text-yellow-400">
              {formatPrice(
                cart.reduce((sum, item) => sum + item.price, 0)
              )}
            </span>
          </div>

          <button
            onClick={() => alert("Checkout will be available in the next step.")}
            className="mt-8 w-full rounded-lg bg-yellow-500 py-4 font-bold text-purple-950"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  </div>
)}  <footer className="border-t border-white/10 px-5 py-7 text-center text-sm text-gray-400">
        © 2026 CraftLink Furnishings. All rights reserved.
      </footer>
    </main>
  );
}
