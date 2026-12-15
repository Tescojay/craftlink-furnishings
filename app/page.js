
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const categories = [
  "Living Room",
  "Bedroom",
  "Office Furniture",
  "Dining Room",
  "Kitchen Furniture",
  "Outdoor Furniture"
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      const { data, error } = await supabase
        .from("products")
        .select(`
          id,
          name,
          description,
          price,
          image_url,
          images,
          seller_profiles!inner (
            business_name,
            approval_status
          )
        `)
        .eq("approval_status", "approved")
        .eq("seller_profiles.approval_status", "approved")
        .order("created_at", { ascending: false });

      if (error) {
        setError("Unable to load furniture. Please try again later.");
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    }

    loadProducts();
  }, []);

  return (
    <>
      <header>
        <div className="container navbar">
          <div className="logo">CRAFTLINK.</div>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#categories">Categories</a>
            <a href="#products">Shop</a>
            <a href="#seller">Become a Seller</a>
          </nav>

          <a href="#products" className="gold-button">
            Explore Furniture
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-content">
            <p>WELCOME TO CRAFTLINK FURNISHINGS</p>

            <h1>
              Discover the Art of
              <span> Luxury Living.</span>
            </h1>

            <p>
              Discover beautiful furniture, connect with
              trusted furniture makers and transform your
              living space.
            </p>

            <a href="#products" className="gold-button">
              Explore Our Collection
            </a>
          </div>
        </section>

        <section className="section" id="categories">
          <div className="container">
            <h2 className="section-title">
              Explore Our Categories
            </h2>

            <p className="section-subtitle">
              Find furniture for every corner of your home.
            </p>

            <div className="category-grid">
              {categories.map((category) => (
                <div className="category-card" key={category}>
                  {category}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="products">
          <div className="container">
            <h2 className="section-title">
              Our Furniture Collection
            </h2>

            <p className="section-subtitle">
              Discover approved furniture from our trusted sellers.
            </p>

            {loading && <p>Loading furniture...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && products.length === 0 && (
              <p>
                No approved furniture products yet.
                Check back soon!
              </p>
            )}

            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  {(product.image_url || product.images?.[0]) && (
                    <img
                      src={product.image_url || product.images[0]}
                      alt={product.name}
                    />
                  )}

                  <div className="product-info">
                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                    <p className="price">
                      {new Intl.NumberFormat("en-NG", {
                        style: "currency",
                        currency: "NGN",
                        maximumFractionDigits: 0
                      }).format(product.price)}
                    </p>

                    <p>
                      Seller: {product.seller_profiles.business_name}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="seller">
          <div className="container">
            <div className="seller-banner">
              <h2>Become a CraftLink Seller</h2>

              <p>
                Showcase your craftsmanship and reach
                customers looking for quality furniture.
              </p>

              <p>Premium Seller Membership: ₦5,000</p>

              <a href="#home" className="gold-button">
                Join CraftLink
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="logo">CRAFTLINK FURNISHINGS</div>
          <p>Luxury furniture. Trusted craftsmanship.</p>
          <p>© 2026 CraftLink Furnishings. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
