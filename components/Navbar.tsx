"use client";

import { motion } from "framer-motion";
import { Coffee, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 text-brand-cream mix-blend-difference"
    >
      <div className="flex items-center gap-2">
        <Coffee className="w-6 h-6" />
        <span className="font-serif text-xl font-bold tracking-wider uppercase">Veloura</span>
      </div>
      <div className="hidden md:flex items-center gap-8 font-sans text-sm uppercase tracking-widest">
        <a href="#hero" className="hover:text-brand-coffee transition-colors">Home</a>
        <a href="#menu" className="hover:text-brand-coffee transition-colors">Menu</a>
        <a href="#story" className="hover:text-brand-coffee transition-colors">Story</a>
      </div>
      <button className="md:hidden">
        <Menu className="w-6 h-6" />
      </button>
    </motion.nav>
  );
}
