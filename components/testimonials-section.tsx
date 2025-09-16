
"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Margaret & Robert Chen",
      location: "Naples, FL",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&h=150&fit=crop&crop=faces",
      rating: 5,
      text: "Finding our dream waterfront retirement home seemed impossible until we discovered this platform. Victoria Sterling understood exactly what we were looking for and made the entire process seamless. We're now living in paradise!",
      propertyType: "Waterfront Luxury Condo",
      verified: true
    },
    {
      id: 2,
      name: "Dr. James Patterson",
      location: "Scottsdale, AZ", 
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "As a retired physician, I needed a community that understood my lifestyle needs. Diana Thompson showed me the perfect golf community with world-class amenities. Her expertise in senior living is unmatched.",
      propertyType: "Golf Community Villa",
      verified: true
    },
    {
      id: 3,
      name: "Eleanor & Thomas Wilson",
      location: "Asheville, NC",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces",
      rating: 5,
      text: "After 40 years in the city, we wanted mountain tranquility. Robert Martinez found us the most beautiful mountain retreat community. The views are breathtaking, and the lifestyle is everything we dreamed of.",
      propertyType: "Mountain View Senior Community",
      verified: true
    },
    {
      id: 4,
      name: "Carol Martinez",
      location: "Miami, FL",
      image: "https://realestateessentials.com/wp-content/uploads/Caro/-M/Carol-Martinez-min.png",
      rating: 5,
      text: "As a real estate agent specializing in senior properties, joining this platform transformed my business. The quality of leads is exceptional, and the marketing tools helped me showcase my expertise to the right audience.",
      propertyType: "Agent Testimonial",
      verified: true
    },
    {
      id: 5,
      name: "George & Susan Taylor",
      location: "Charleston, SC",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop&crop=faces",
      rating: 5,
      text: "We toured 15 communities before finding 'the one' through this directory. The detailed property information and direct agent communication saved us months of searching. Now we're living our best life by the water!",
      propertyType: "Waterfront Senior Living",
      verified: true
    }
  ];

  // Auto-advance testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonialData = testimonials?.[currentTestimonial];

  return (
    <section className="py-24 luxury-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            What Our <span className="text-luxury-gold">Clients</span> Say
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Discover why thousands trust us to find their perfect luxury retirement home
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto mb-16"
        >
          <Card className="luxury-card p-8 md:p-12 relative overflow-hidden">
            {/* Quote decoration */}
            <div className="absolute top-6 left-6 w-16 h-16 bg-luxury-gold/10 rounded-full flex items-center justify-center">
              <Quote className="w-8 h-8 text-luxury-gold" />
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-center">
              {/* Testimonial Content */}
              <div className="md:col-span-2">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(currentTestimonialData?.rating || 5)]?.map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-luxury-gold fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <blockquote className="text-lg md:text-xl text-gray-200 leading-relaxed mb-6 italic">
                    "{currentTestimonialData?.text || 'Testimonial text'}"
                  </blockquote>

                  {/* Property Type */}
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-luxury-gold/20 border border-luxury-gold/30 mb-4">
                    <span className="text-luxury-gold font-medium text-sm">
                      {currentTestimonialData?.propertyType || 'Property Type'}
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Author Info */}
              <div className="text-center">
                <motion.div
                  key={`${currentTestimonial}-image`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative w-24 h-24 mx-auto mb-4"
                >
                  <div className="w-24 h-24 bg-gray-600 rounded-full overflow-hidden ring-2 ring-luxury-gold/30">
                    <Image
                      src={currentTestimonialData?.image || ''}
                      alt={currentTestimonialData?.name || 'Client'}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  {currentTestimonialData?.verified && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-luxury-gold rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-luxury-dark" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </motion.div>

                <motion.div
                  key={`${currentTestimonial}-info`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <h4 className="text-lg font-semibold text-white mb-1">
                    {currentTestimonialData?.name || 'Client Name'}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {currentTestimonialData?.location || 'Location'}
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <Button
                onClick={prevTestimonial}
                variant="ghost"
                size="sm"
                className="text-luxury-gold hover:bg-luxury-gold/20"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              {/* Indicators */}
              <div className="flex items-center gap-2">
                {testimonials?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial 
                        ? 'bg-luxury-gold scale-125' 
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                onClick={nextTestimonial}
                variant="ghost"
                size="sm"
                className="text-luxury-gold hover:bg-luxury-gold/20"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Bottom Grid of Mini Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials?.slice(0, 3)?.map((testimonial, index) => (
            <motion.div
              key={testimonial?.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="luxury-card p-6 h-full hover:shadow-xl transition-all duration-300 group hover:border-luxury-gold/30 cursor-pointer"
                onClick={() => setCurrentTestimonial(index)}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gray-600 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={testimonial?.image || ''}
                      alt={testimonial?.name || 'Client'}
                      width={48}
                      height={48}
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-white font-semibold truncate group-hover:text-luxury-gold transition-colors">
                      {testimonial?.name || 'Client Name'}
                    </h4>
                    <div className="flex">
                      {[...Array(testimonial?.rating || 5)]?.map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-luxury-gold fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                  "{testimonial?.text || 'Testimonial text'}"
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
