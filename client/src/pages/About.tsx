import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, Award, Users, Sprout } from "lucide-react";
import { Link } from "wouter";

/**
 * About Page - Company Story and Values
 * Design Philosophy: Warm, inviting, lifestyle-focused
 * Features: Company story, team values, sustainability focus
 */

export default function About() {
  const values = [
    {
      icon: Sprout,
      title: "Sustainability",
      description: "We partner with eco-friendly farms and use sustainable packaging to protect our planet",
    },
    {
      icon: Award,
      title: "Quality",
      description: "Every fruit is hand-selected and inspected to ensure peak freshness and taste",
    },
    {
      icon: Users,
      title: "Community",
      description: "We support local farmers and give back to communities through our charitable programs",
    },
  ];

  const team = [
    { name: "Sarah Johnson", role: "Founder & CEO", emoji: "👩‍💼" },
    { name: "Michael Chen", role: "Head of Operations", emoji: "👨‍💼" },
    { name: "Emma Rodriguez", role: "Sustainability Officer", emoji: "👩‍🌾" },
    { name: "James Wilson", role: "Customer Success Lead", emoji: "👨‍💻" },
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
              <a className="text-foreground hover:text-primary transition-colors cursor-pointer font-bold">About</a>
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
      <section className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 py-16">
        <div className="container">
          <h1 className="text-5xl font-bold mb-4">About Fresh Market</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Bringing fresh, organic fruits directly from farms to your table since 2020
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                Fresh Market was born from a simple idea: everyone deserves access to truly fresh, organic fruits without the hassle of farmers' markets or expensive specialty stores.
              </p>
              <p>
                Our founder, Sarah Johnson, grew up on a family farm and witnessed firsthand the quality difference between farm-fresh produce and supermarket alternatives. She decided to bridge that gap.
              </p>
              <p>
                Today, we work with over 50 local and organic farms across the region, delivering fresh fruits to thousands of happy customers every week. We're committed to sustainability, fair trade practices, and supporting our farming communities.
              </p>
            </div>
          </div>
          <div className="relative h-96">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663121822777/noFSsVpMkdethd6WmcqQF5/fruit-market-lifestyle-g2ispDjXX2nL3z4fDiknBF.webp"
              alt="Our Farm"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <Card key={idx} className="card-hover p-8 border-2 border-primary/10 hover:border-primary/30">
                  <div className="fruit-badge mb-6">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <Card key={idx} className="card-hover overflow-hidden border-0 shadow-lg text-center p-8">
                <div className="text-6xl mb-4">{member.emoji}</div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-primary font-semibold">{member.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-primary via-secondary to-accent text-white">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <p className="text-lg opacity-90">Partner Farms</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">10K+</div>
              <p className="text-lg opacity-90">Happy Customers</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <p className="text-lg opacity-90">Organic Certified</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">4.8★</div>
              <p className="text-lg opacity-90">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Join Our Community</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the difference fresh, organic fruits can make. Start your journey with Fresh Market today.
          </p>
          <Link href="/shop">
            <a className="btn-primary inline-block cursor-pointer">Shop Now</a>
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
