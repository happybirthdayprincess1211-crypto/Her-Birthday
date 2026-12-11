import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Menu, X, Cake, Film, Camera, Mail } from 'lucide-react';
import { BIRTHDAY_DATA } from '../data/memories';

export default function RomanticNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Memories", href: "#memories", icon: Camera },
    { name: "Special Wishes", href: "#special-wishes", icon: Heart },
    { name: "Nicknames", href: "#nicknames", icon: Sparkles },
    { name: "Love Letter", href: "#letter", icon: Mail },
    { name: "Birthday Cake", href: "#cake", icon: Cake },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-white/85 backdrop-blur-md border-b border-pink-romantic/40 shadow-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand / Name */}
        <a
          href="#"
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-soft to-pink-blush border border-pink-romantic flex items-center justify-center text-cherry shadow-sm group-hover:scale-105 transition-transform duration-300">
            <Heart className="w-5 h-5 fill-cherry text-cherry animate-pulse" />
          </div>
          <div>
            <span className="font-display font-bold text-xl sm:text-2xl text-cherry-950 tracking-tight">
              {BIRTHDAY_DATA.recipient.name}
            </span>
            <span className="font-serif italic text-cherry font-semibold text-sm ml-1.5 hidden sm:inline">
              • Birthday Surprise ✨
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-pink-romantic shadow-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-xs font-semibold text-cherry-900 hover:text-cherry hover:bg-pink-soft/80 transition-all duration-200 font-sans tracking-wide"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full bg-white/80 border border-pink-romantic/60 text-cherry shadow-sm focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cream/95 backdrop-blur-xl border-b border-pink-romantic/50 px-6 py-6 shadow-xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/80 border border-pink-romantic/40 text-cherry-900 font-medium text-base active:bg-pink-100"
                >
                  <div className="p-2 rounded-xl bg-pink-blush text-cherry">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
