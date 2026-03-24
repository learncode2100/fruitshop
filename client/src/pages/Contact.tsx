import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";

/**
 * Contact Page - Get in Touch
 * Design Philosophy: Professional, welcoming, with interactive form
 * Features: Contact form, business hours, location info, FAQ
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "hello@freshmarket.com",
      link: "mailto:hello@freshmarket.com",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "(555) 123-4567",
      link: "tel:+15551234567",
    },
    {
      icon: MapPin,
      title: "Address",
      content: "123 Farm Lane, Harvest City, HC 12345",
      link: "#",
    },
    {
      icon: Clock,
      title: "Hours",
      content: "Mon-Fri: 9 AM - 6 PM EST",
      link: "#",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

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
              <a className="text-foreground hover:text-primary transition-colors cursor-pointer font-bold">Contact</a>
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
          <h1 className="text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, idx) => {
              const Icon = info.icon;
              return (
                <a
                  key={idx}
                  href={info.link}
                  className="no-underline"
                >
                  <Card className="card-hover p-8 border-2 border-primary/10 hover:border-primary/30 text-center h-full">
                    <div className="fruit-badge mx-auto mb-4">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{info.title}</h3>
                    <p className="text-muted-foreground hover:text-primary transition-colors">
                      {info.content}
                    </p>
                  </Card>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-primary/20 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-primary/20 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-primary/20 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-primary/20 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Your message here..."
                    required
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <Card className="p-6 border-2 border-primary/10">
                  <h3 className="font-bold text-lg mb-2">What are your delivery times?</h3>
                  <p className="text-muted-foreground">
                    We offer same-day delivery for orders placed before 2 PM EST, Monday through Friday. Weekend deliveries are available in select areas.
                  </p>
                </Card>
                <Card className="p-6 border-2 border-primary/10">
                  <h3 className="font-bold text-lg mb-2">Do you ship internationally?</h3>
                  <p className="text-muted-foreground">
                    Currently, we deliver within the continental United States. We're working on expanding our shipping options soon!
                  </p>
                </Card>
                <Card className="p-6 border-2 border-primary/10">
                  <h3 className="font-bold text-lg mb-2">What if I'm not satisfied with my order?</h3>
                  <p className="text-muted-foreground">
                    We offer a 100% satisfaction guarantee. If you're not happy with your fruits, contact us within 24 hours for a full refund or replacement.
                  </p>
                </Card>
                <Card className="p-6 border-2 border-primary/10">
                  <h3 className="font-bold text-lg mb-2">Are all your fruits organic?</h3>
                  <p className="text-muted-foreground">
                    Yes! All our fruits are certified organic and sourced from trusted farms that follow sustainable farming practices.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary via-secondary to-accent text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-lg mb-8 opacity-90">
            Browse our fresh selection and place your first order today
          </p>
          <Link href="/shop">
            <a className="inline-block bg-white text-primary font-bold px-8 py-3 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
              Shop Now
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
