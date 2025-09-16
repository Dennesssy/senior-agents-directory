
"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { Button } from "./ui/button";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: "Search Properties", href: "#hero" },
    { label: "Find Agents", href: "#hero" },
    { label: "Watch Live", href: "#watch-live" },
    { label: "Contact Us", href: "#contact" }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-dark border-t border-luxury-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid lg:grid-cols-3 gap-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl font-bold text-white mb-4">
              Senior<span className="text-luxury-gold">Directory</span>
            </h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              The premier platform connecting discerning seniors with luxury living opportunities 
              and professional real estate agents who specialize in the unique needs of senior clients.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+18005558987"
                className="flex items-center gap-3 text-luxury-gold hover:text-luxury-gold-light transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>+1 (800) 555-LUXURY</span>
              </a>
              <a
                href="mailto:hello@senioragentsdirectory.com"
                className="flex items-center gap-3 text-luxury-gold hover:text-luxury-gold-light transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>hello@senioragentsdirectory.com</span>
              </a>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-4 h-4" />
                <span>Miami, FL</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-semibold text-white mb-6">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks?.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link?.href || '#')}
                  className="block text-gray-300 hover:text-luxury-gold transition-colors duration-200"
                >
                  {link?.label || 'Link'}
                </button>
              ))}
            </nav>
          </motion.div>

          {/* Newsletter/CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-semibold text-white mb-6">Stay Connected</h4>
            <p className="text-gray-300 mb-6">
              Get updates on new luxury properties and exclusive opportunities for senior living.
            </p>
            <div className="space-y-4">
              <Button
                onClick={() => scrollToSection('#contact')}
                className="w-full btn-luxury-primary"
              >
                Get Started Today
              </Button>
              <Button
                onClick={() => window.open("https://seniorlifestyletv.com/#3559ab28-552a-4e93-905b-f3beb44dabac", "_blank")}
                variant="outline"
                className="w-full border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/20"
              >
                Watch Senior Lifestyle TV
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-luxury-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-gray-400 text-sm text-center sm:text-left"
          >
            © {currentYear} Senior Agents Directory. Luxury senior living made simple.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <Button
              onClick={scrollToTop}
              variant="ghost"
              size="sm"
              className="text-luxury-gold hover:bg-luxury-gold/20"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              Back to Top
            </Button>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
