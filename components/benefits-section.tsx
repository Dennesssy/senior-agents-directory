
"use client";

import { motion } from "framer-motion";
import { 
  Home, 
  Users, 
  Shield, 
  Star, 
  MapPin, 
  Heart, 
  Award,
  TrendingUp,
  Clock,
  CheckCircle
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export default function BenefitsSection() {
  const seniorBenefits = [
    {
      icon: Home,
      title: "Luxury Properties",
      description: "Curated selection of premium senior living communities with world-class amenities"
    },
    {
      icon: Shield,
      title: "Trusted Experts",
      description: "Verified agents specializing in senior real estate with proven track records"
    },
    {
      icon: MapPin,
      title: "Prime Locations",
      description: "Properties in desirable areas close to healthcare, entertainment, and family"
    },
    {
      icon: Heart,
      title: "Lifestyle Match",
      description: "Find communities that align with your interests, hobbies, and lifestyle preferences"
    }
  ];

  const agentBenefits = [
    {
      icon: Users,
      title: "Quality Leads",
      description: "Connect with serious buyers actively searching for luxury senior properties"
    },
    {
      icon: Star,
      title: "Premium Exposure",
      description: "Showcase your expertise on our highly-trafficked luxury platform"
    },
    {
      icon: Award,
      title: "Professional Growth",
      description: "Build your reputation in the lucrative senior real estate market"
    },
    {
      icon: TrendingUp,
      title: "Market Advantage",
      description: "Access to market insights and trending senior living preferences"
    }
  ];

  const features = [
    "Advanced search with luxury filters",
    "Virtual property tours",
    "Direct agent communication",
    "Market insights and reports",
    "Concierge-level support",
    "Exclusive property previews"
  ];

  return (
    <section className="py-24 luxury-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Why Choose <span className="text-luxury-gold">Our Platform</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Whether you're seeking your dream retirement home or growing your real estate business, 
            we provide the luxury experience you deserve.
          </p>
        </motion.div>

        {/* Main Benefits Grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* For Seniors */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h3 className="font-display text-3xl font-bold text-luxury-gold mb-4">
                For Discerning Seniors
              </h3>
              <p className="text-gray-300 text-lg">
                Discover your perfect luxury retirement lifestyle
              </p>
            </div>

            <div className="space-y-6">
              {seniorBenefits?.map((benefit, index) => {
                const Icon = benefit?.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <Card className="luxury-card p-6 hover:shadow-2xl transition-all duration-300 group hover:border-luxury-gold/30">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-luxury-gold/20 rounded-xl flex items-center justify-center group-hover:bg-luxury-gold/30 transition-colors">
                          <Icon className="w-6 h-6 text-luxury-gold" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-luxury-gold transition-colors">
                            {benefit?.title || 'Benefit'}
                          </h4>
                          <p className="text-gray-300 leading-relaxed">
                            {benefit?.description || 'Description'}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-8 text-center"
            >
              <Button 
                className="btn-luxury-primary px-8 py-3 text-lg"
                onClick={() => document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Your Search
              </Button>
            </motion.div>
          </motion.div>

          {/* For Agents */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h3 className="font-display text-3xl font-bold text-luxury-gold mb-4">
                For Professional Agents
              </h3>
              <p className="text-gray-300 text-lg">
                Grow your business in the luxury senior market
              </p>
            </div>

            <div className="space-y-6">
              {agentBenefits?.map((benefit, index) => {
                const Icon = benefit?.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <Card className="luxury-card p-6 hover:shadow-2xl transition-all duration-300 group hover:border-luxury-gold/30">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-luxury-gold/20 rounded-xl flex items-center justify-center group-hover:bg-luxury-gold/30 transition-colors">
                          <Icon className="w-6 h-6 text-luxury-gold" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-luxury-gold transition-colors">
                            {benefit?.title || 'Benefit'}
                          </h4>
                          <p className="text-gray-300 leading-relaxed">
                            {benefit?.description || 'Description'}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-8 text-center"
            >
              <Button 
                className="btn-luxury-primary px-8 py-3 text-lg"
                onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
              >
                Join Our Network
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="font-display text-3xl font-bold text-white mb-12">
            Premium Platform Features
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features?.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 justify-center md:justify-start"
              >
                <CheckCircle className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                <span className="text-gray-300">
                  {feature || 'Feature'}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
