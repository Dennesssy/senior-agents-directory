
"use client";

import { motion } from "framer-motion";
import { Play, Star, Users, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";

export default function WatchLiveSection() {
  const stats = [
    { icon: Users, value: "250K+", label: "Monthly Viewers" },
    { icon: Star, value: "4.9", label: "Average Rating" },
    { icon: TrendingUp, value: "85%", label: "Senior Engagement" },
  ];

  const handleWatchLive = () => {
    window.open("https://seniorlifestyletv.com/#3559ab28-552a-4e93-905b-f3beb44dabac", "_blank");
  };

  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-dark via-black to-luxury-dark opacity-90" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--luxury-gold) / 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, hsl(var(--luxury-gold) / 0.05) 0%, transparent 50%)`
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-luxury-gold/20 border border-luxury-gold/30 mb-6"
            >
              <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse" />
              <span className="text-luxury-gold font-medium">LIVE NOW</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Watch <span className="text-luxury-gold">Senior Lifestyle TV</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-xl text-gray-300 mb-8 leading-relaxed"
            >
              Experience luxury senior living through our exclusive live streaming channel. 
              Get insider access to property tours, expert interviews, and lifestyle content 
              tailored for discerning seniors.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Button
                onClick={handleWatchLive}
                className="btn-luxury-primary text-lg px-8 py-4 rounded-full shadow-2xl hover:shadow-luxury-gold/20 group"
              >
                <Play className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
                Watch Live Now
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-8 mt-12"
            >
              {stats?.map((stat, index) => {
                const Icon = stat?.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <Icon className="w-8 h-8 text-luxury-gold mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white mb-1">
                      {stat?.value || '0'}
                    </div>
                    <div className="text-sm text-gray-400">
                      {stat?.label || 'Metric'}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Video Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-video bg-gradient-to-br from-luxury-charcoal to-luxury-dark rounded-2xl overflow-hidden shadow-2xl">
              {/* Mock video preview */}
              <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/20 to-transparent" />
              
              {/* Play button overlay */}
              <motion.button
                onClick={handleWatchLive}
                className="absolute inset-0 flex items-center justify-center group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-20 h-20 bg-luxury-gold/90 rounded-full flex items-center justify-center shadow-2xl group-hover:bg-luxury-gold transition-colors animate-glow">
                  <Play className="w-8 h-8 text-luxury-dark ml-1 group-hover:scale-110 transition-transform" />
                </div>
              </motion.button>

              {/* Mock content */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="luxury-card p-4 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-white font-medium">Live: Luxury Property Tour</span>
                  </div>
                  <p className="text-gray-300 text-sm">
                    Join us for an exclusive tour of waterfront luxury communities
                  </p>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-luxury-gold/20 rounded-full blur-xl"
            />
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 w-12 h-12 bg-luxury-gold/30 rounded-full blur-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
