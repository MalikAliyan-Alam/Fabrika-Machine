import { Link } from "wouter";
import { Menu, Search } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-black/80 backdrop-blur-lg border-b border-white/5 py-4" : "py-8"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <a className="text-2xl font-serif tracking-widest text-white hover:text-primary transition-colors cursor-pointer">
            FABRIKA<span className="text-primary">.</span>
          </a>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12 font-sans text-xs tracking-[0.2em] font-medium">
          <a href="#menu" className="hover:text-primary transition-colors uppercase">Dining</a>
          <a href="#events" className="hover:text-primary transition-colors uppercase">Nightlife</a>
          <a href="#vip" className="hover:text-primary transition-colors uppercase">VIP</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <Search className="w-5 h-5 text-white/50 hover:text-white transition-colors cursor-pointer" />
          
          <button className="hidden md:block px-6 py-2 btn-champagne text-black text-xs tracking-widest hover:brightness-110 transition-all duration-300">
            BOOK TABLE
          </button>
          
          <Menu className="w-6 h-6 md:hidden text-white" />
        </div>
      </div>
    </nav>
  );
}