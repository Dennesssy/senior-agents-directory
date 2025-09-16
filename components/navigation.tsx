
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "./ui/button";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home", isPage: true },
    { href: "/properties", label: "Properties", isPage: true },
    { href: "/agents", label: "Agents", isPage: true },
    { href: "/staging-studio", label: "Pro Staging", isPage: true },
    { href: "#benefits", label: "About" },
    { href: "#contact", label: "Contact" }
  ];

  const handleNavigation = (href: string, isPage?: boolean) => {
    if (isPage) {
      window.location.href = href;
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-luxury-dark/95 backdrop-blur-md border-b border-luxury-gold/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex-shrink-0"
          >
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white">
              Senior<span className="text-luxury-gold">Directory</span>
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="hidden md:flex items-center space-x-8"
          >
            {navLinks?.map((link, index) => (
              <motion.button
                key={link?.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                onClick={() => handleNavigation(link?.href || '#', link?.isPage)}
                className="text-white hover:text-luxury-gold transition-colors duration-200 font-medium"
              >
                {link?.label || 'Link'}
              </motion.button>
            ))}
          </motion.nav>

          {/* Desktop CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="hidden md:flex items-center space-x-4"
          >
            <Button
              onClick={() => window.open("tel:+18005558987", "_self")}
              variant="ghost"
              size="sm"
              className="text-luxury-gold hover:bg-luxury-gold/20"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
            <Button
              onClick={() => handleNavigation('#contact')}
              className="btn-luxury-primary"
            >
              Get Started
            </Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-white hover:text-luxury-gold transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-luxury-dark/98 backdrop-blur-md border-t border-luxury-gold/20"
          >
            <div className="max-w-7xl mx-auto px-4 py-6">
              {/* Mobile Navigation Links */}
              <nav className="space-y-4 mb-6">
                {navLinks?.map((link, index) => (
                  <motion.button
                    key={link?.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    onClick={() => handleNavigation(link?.href || '#', link?.isPage)}
                    className="block w-full text-left text-white hover:text-luxury-gold transition-colors duration-200 font-medium py-2"
                  >
                    {link?.label || 'Link'}
                  </motion.button>
                ))}
              </nav>

              {/* Mobile Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="space-y-3 mb-6"
              >
                <a
                  href="tel:+18005558987"
                  className="flex items-center gap-3 text-luxury-gold hover:text-luxury-gold-light transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>+1 (800) 555-8987</span>
                </a>
                <a
                  href="mailto:hello@senioragentsdirectory.com"
                  className="flex items-center gap-3 text-luxury-gold hover:text-luxury-gold-light transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>hello@senioragentsdirectory.com</span>
                </a>
              </motion.div>

              {/* Mobile CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="space-y-3"
              >
                <Button
                  onClick={() => handleNavigation('/')}
                  className="w-full btn-luxury-primary"
                >
                  Search Properties
                </Button>
                <Button
                  onClick={() => handleNavigation('#contact')}
                  variant="outline"
                  className="w-full border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/20"
                >
                  Join as Agent
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
