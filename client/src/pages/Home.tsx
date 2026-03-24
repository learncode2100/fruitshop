import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, Leaf, Zap, Heart } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

/**
 * Home Page - Vibrant Modern Marketplace
 * Design Philosophy: Energetic, playful, dynamic layouts with fruit-inspired colors
 * Color Palette: Warm oranges (#FF6B35), vibrant reds (#E63946), fresh greens (#2A9D8F), sunny yellows (#FFB703)
 * Interactions: Spring-like bounces, hover lifts, smooth scroll reveals
 */

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const products = [
    {
      id: 1,
      name: "Fresh Strawberries",
      price: "$4.99",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍓",
    },
    {
      id: 2,
      name: "Organic Bananas",
      price: "$2.49",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍌",
    },
    {
      id: 3,
      name: "Juicy Oranges",
      price: "$3.99",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍊",
    },
    {
      id: 4,
      name: "Sweet Mangoes",
      price: "$5.99",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🥭",
    },
    {
      id: 5,
      name: "Crispy Apples",
      price: "$3.49",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍎",
    },
    {
      id: 6,
      name: "Tropical Pineapple",
      price: "$4.49",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/organic-fruits-collection-9t8fiXdk9SRsrdmx8by7dL.webp",
      badge: "🍍",
    },
  ];

  const features = [
    {
      icon: Leaf,
      title: "100% Organic",
      description: "Farm-fresh fruits sourced directly from trusted organic farms",
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Same-day delivery available for orders placed before 2 PM",
    },
    {
      icon: Heart,
      title: "Quality Guaranteed",
      description: "We guarantee the freshness and quality of every fruit",
    },
  ];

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
              <a className="text-foreground hover:text-primary transition-colors cursor-pointer">Shop</a>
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

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 py-20">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              <span className="gradient-text">Fresh Fruits</span>
              <br />
              Delivered Daily
            </h1>
            <p className="text-xl text-muted-foreground">
              Experience the finest selection of organic, farm-fresh fruits delivered straight to your doorstep. Taste the difference quality makes.
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/shop">
                <a className="btn-primary inline-block cursor-pointer">Shop Now</a>
              </Link>
              <Button variant="outline" className="px-6 py-3">
                Learn More
              </Button>
            </div>
          </div>
          <div className="relative h-96 lg:h-full">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/hero-fresh-fruits-jV8YHejgFynhvTE5yA5doj.webp"
              alt="Fresh Fruits"
              className="w-full h-full object-cover rounded-2xl shadow-2xl animate-bounce-slow"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="card-hover p-8 border-2 border-primary/10 hover:border-primary/30 text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="fruit-badge">
                      <Icon size={24} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gradient-to-b from-background to-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-lg text-muted-foreground">
              Handpicked selection of the freshest fruits available today
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, idx) => (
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
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-muted-foreground mb-4">Premium quality, hand-selected</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">{product.price}</span>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      <ShoppingCart size={18} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/shop">
              <a className="btn-secondary inline-block cursor-pointer">View All Products</a>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary via-secondary to-accent text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Taste the Difference?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of happy customers enjoying fresh, organic fruits delivered to their homes
          </p>
          <Link href="/shop">
            <a className="inline-block bg-white text-primary font-bold px-8 py-3 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
              Start Shopping
            </a>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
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
