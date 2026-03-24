import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, Filter } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

/**
 * Shop Page - Product Catalog
 * Design Philosophy: Dynamic grid with interactive filtering and product showcase
 * Features: Category filters, price range, sorting options
 */

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const categories = ["all", "berries", "tropical", "citrus", "stone-fruit"];

  const allProducts = [
    {
      id: 1,
      name: "Fresh Strawberries",
      price: 4.99,
      category: "berries",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍓",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Organic Bananas",
      price: 2.49,
      category: "tropical",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍌",
      rating: 4.9,
    },
    {
      id: 3,
      name: "Juicy Oranges",
      price: 3.99,
      category: "citrus",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍊",
      rating: 4.7,
    },
    {
      id: 4,
      name: "Sweet Mangoes",
      price: 5.99,
      category: "tropical",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🥭",
      rating: 4.9,
    },
    {
      id: 5,
      name: "Crispy Apples",
      price: 3.49,
      category: "stone-fruit",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍎",
      rating: 4.8,
    },
    {
      id: 6,
      name: "Tropical Pineapple",
      price: 4.49,
      category: "tropical",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍍",
      rating: 4.8,
    },
    {
      id: 7,
      name: "Blueberries",
      price: 6.99,
      category: "berries",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🫐",
      rating: 4.9,
    },
    {
      id: 8,
      name: "Lemons",
      price: 2.99,
      category: "citrus",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍋",
      rating: 4.6,
    },
    {
      id: 9,
      name: "Peaches",
      price: 4.99,
      category: "stone-fruit",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍑",
      rating: 4.7,
    },
  ];

  const filteredProducts = selectedCategory === "all" 
    ? allProducts 
    : allProducts.filter(p => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container flex items-center justify-between py-4">
          <Link href="/">
            <a className="text-2xl font-bold gradient-text cursor-pointer">🍎 Fresh Market</a>
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="/shop">
              <a className="text-foreground hover:text-primary transition-colors cursor-pointer font-bold">Shop</a>
            </Link>
            <Link href="/about">
              <a className="text-foreground hover:text-primary transition-colors cursor-pointer">About</a>
            </Link>
            <Link href="/contact">
              <a className="text-foreground hover:text-primary transition-colors cursor-pointer">Contact</a>
            </Link>
            <button className="btn-primary flex items-center gap-2">
              <ShoppingCart size={20} />
              Cart
            </button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-2">Shop Our Collection</h1>
          <p className="text-lg text-muted-foreground">Browse our selection of fresh, organic fruits</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-2 border-primary/10 sticky top-24">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Filter size={20} />
                Filters
              </h3>

              {/* Category Filter */}
              <div className="mb-8">
                <h4 className="font-bold mb-4 text-sm uppercase tracking-wide">Category</h4>
                <div className="space-y-3">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-300 capitalize ${
                        selectedCategory === cat
                          ? "bg-primary text-primary-foreground font-bold"
                          : "bg-gray-100 text-foreground hover:bg-gray-200"
                      }`}
                    >
                      {cat === "all" ? "All Products" : cat.replace("-", " ")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <h4 className="font-bold mb-4 text-sm uppercase tracking-wide">Sort By</h4>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-primary/20 rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing {sortedProducts.length} product{sortedProducts.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedProducts.map((product, idx) => (
                <Card
                  key={product.id}
                  className="card-hover overflow-hidden border-0 shadow-lg hover:shadow-2xl"
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="relative overflow-hidden h-48 bg-gradient-to-br from-primary/10 to-accent/10">
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`w-full h-full object-cover transition-transform duration-500 ${
                        hoveredCard === idx ? "scale-110" : "scale-100"
                      }`}
                    />
                    <div className="absolute top-4 right-4 text-4xl animate-bounce">{product.badge}</div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold flex-1">{product.name}</h3>
                      <span className="text-sm bg-accent/10 text-accent px-2 py-1 rounded">
                        ⭐ {product.rating}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-4 text-sm">Premium quality, hand-selected</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
                      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        <ShoppingCart size={18} />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 mt-20">
        <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Fresh Market</h3>
            <p className="text-gray-300">Delivering freshness to your doorstep since 2020</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/shop">
                  <a className="hover:text-primary transition-colors cursor-pointer">Shop</a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="hover:text-primary transition-colors cursor-pointer">About Us</a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="hover:text-primary transition-colors cursor-pointer">Contact</a>
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Shipping Info</li>
              <li>Returns</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Email: hello@freshmarket.com</li>
              <li>Phone: (555) 123-4567</li>
              <li>Hours: 9 AM - 6 PM EST</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 Fresh Market. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
