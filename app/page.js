
const categories = [
  "Living Room",
  "Bedroom",
  "Office Furniture",
  "Dining Room",
  "Kitchen Furniture",
  "Outdoor Furniture"
];

const products = [
  {
    name: "Luxury Royal Sofa",
    price: "₦850,000",
    category: "Living Room",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800"
  },
  {
    name: "Premium King Bed",
    price: "₦1,200,000",
    category: "Bedroom",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
  },
  {
    name: "Modern Dining Set",
    price: "₦650,000",
    category: "Dining Room",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800"
  },
  {
    name: "Executive Office Chair",
    price: "₦280,000",
    category: "Office Furniture",
    image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=800"
  }
];

export default function Home() {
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
              Your trusted destination for premium furniture.
              Discover beautiful designs, connect with talented
              furniture makers and transform your living space.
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
              Find the perfect furniture for every corner of your home.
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
              Featured Furniture
            </h2>

            <p className="section-subtitle">
              Discover carefully selected furniture designs.
            </p>

            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <div className="product-info">
                    <p>{product.category}</p>
                    <h3>{product.name}</h3>
                    <p className="price">{product.price}</p>
                    <a href="#seller" className="gold-button">
                      Enquire Now
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="seller">
          <div className="container">
            <div className="seller-banner">
              <h2>Are You a Furniture Maker?</h2>

              <p>
                Join CraftLink Furnishings and showcase your
                furniture to customers looking for quality
                craftsmanship.
              </p>

              <p>
                Premium Seller Membership: ₦5,000
              </p>

              <a href="mailto:craftlinkfurnishings@gmail.com"
                className="gold-button">
                Become a Seller
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="logo">CRAFTLINK FURNISHINGS</div>

          <p>
            Bringing quality craftsmanship and luxury furniture
            closer to you.
          </p>

          <p>© 2026 CraftLink Furnishings. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
