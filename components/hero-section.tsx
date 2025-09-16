
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Home, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImagePreloader, imageOptimization } from "@/lib/performance";
import { usePerformance, useImagePreloader } from "@/hooks/use-performance";
import TypewriterAnimation from "./typewriter-animation";
import { searchAgents, getAgentsByZipCode } from "@/data/agents";
import { toast } from "sonner";

const heroImages = [
  {
    src: "https://cdn.abacus.ai/images/928b70d0-94b2-4cc1-866e-d37a2872ae51.png",
    alt: "Professionally staged luxury living room with elegant modern furniture and sophisticated decor",
    title: "Staged Luxury Homes"
  },
  {
    src: "https://plus.unsplash.com/premium_photo-1680382578857-c331ead9ed51?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bHV4dXJ5JTIwa2l0Y2hlbnxlbnwwfHwwfHx8MA%3D%3D", 
    alt: "Modern luxury kitchen with premium appliances and perfect staging presentation",
    title: "Gourmet Kitchens"
  },
  {
    src: "https://plus.unsplash.com/premium_photo-1746471641309-eb67bd7533bf?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8",
    alt: "Modern sunlit bedroom with luxury furniture and hotel-like styling",
    title: "Luxury Bedrooms"
  },
  {
    src: "https://cdn.abacus.ai/images/bcfbb55e-639a-48a1-99ad-8e9c8e059f83.png",
    alt: "Elegant dining room with beautiful table settings and crystal chandelier",
    title: "Elegant Dining"
  },
  {
    src: "https://cdn.abacus.ai/images/d905d7b1-a157-4bf3-906c-f8daa065342e.png",
    alt: "Stunning luxury home exterior with perfect curb appeal and manicured landscaping",
    title: "Premium Properties"
  },
  {
    src: "https://thumbor.forbes.com/thumbor/fit-in/x/https://www.forbes.com/home-improvement/wp-content/uploads/2024/04/Kohler-x-SM_aae95667-scaled-e1713339518935.jpg",
    alt: "Spa-like luxury bathroom with premium fixtures and elegant presentation",
    title: "Spa Bathrooms"
  },
  {
    src: "https://www.luxurypresence.com/wp-content/uploads/2021/04/tim-van-der-kuip-cps2x8jyms8-unsplash-1-1920x1080.jpg",
    alt: "Professional home office staging with sophisticated furniture and lighting",
    title: "Luxury Home Office"
  },
  {
    src: "https://cdn.mos.cms.futurecdn.net/Kq565BCFtFvt7YFnfL7srn.jpg",
    alt: "Elegant outdoor patio space with premium furniture and luxury staging",
    title: "Outdoor Living"
  }
];

interface HeroSectionProps {
  onSearch?: (query: string, searchType: string, location: string) => void;
}

export default function HeroSection({ onSearch }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchType, setSearchType] = useState("both");
  const [location, setLocation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  // Performance hooks
  const { getOptimizedImageSettings, getAnimationSettings, isSlowConnection } = usePerformance();
  const { preloadImages, isImageLoaded } = useImagePreloader();
  
  // Get optimized settings
  const imageSettings = getOptimizedImageSettings();
  const animationSettings = getAnimationSettings();

  // Preload images with performance-aware batching
  useEffect(() => {
    const imageSources = heroImages.map(img => img.src);
    
    preloadImages(imageSources, {
      batchSize: isSlowConnection ? 1 : 2, // Slower connections load one at a time
      priority: 'high',
      delay: isSlowConnection ? 200 : 100,
    });
  }, [preloadImages, isSlowConnection]);

  // Auto-advance slideshow - performance-aware timing
  useEffect(() => {
    const interval = isSlowConnection ? 10000 : 8000; // Even slower on slow connections
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, interval);
    return () => clearInterval(timer);
  }, [isSlowConnection]);

  const handleSearch = async () => {
    if (!searchQuery?.trim() && !location?.trim()) {
      toast.error("Please enter a search term or location");
      return;
    }
    
    setIsLoading(true);
    try {
      // Check if location is a zip code (5 digits)
      const isZipCode = /^\d{5}$/.test(location?.trim() || '');
      let results;
      
      if (isZipCode) {
        // Search by zip code
        results = getAgentsByZipCode(location!.trim());
        if (results.length > 0) {
          toast.success(`Found ${results.length} agent(s) in ${location}`);
          // Redirect to agents page with results
          const params = new URLSearchParams({ zipCode: location!.trim() });
          window.location.href = `/agents?${params.toString()}`;
        } else {
          toast.error(`No agents found in zip code ${location}`);
        }
      } else {
        // General search
        results = searchAgents(searchQuery, location);
        if (results.length > 0) {
          toast.success(`Found ${results.length} matching agent(s)`);
          const params = new URLSearchParams();
          if (searchQuery?.trim()) params.set('query', searchQuery.trim());
          if (location?.trim()) params.set('location', location.trim());
          params.set('type', searchType);
          window.location.href = `/agents?${params.toString()}`;
        } else {
          toast.error("No agents found matching your search criteria");
        }
      }
      
      onSearch?.(searchQuery, searchType, location);
    } catch (error) {
      toast.error("Search failed. Please try again.");
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you'd reverse geocode these coordinates
          setLocation(`${position?.coords?.latitude?.toFixed(2)}, ${position?.coords?.longitude?.toFixed(2)}`);
        },
        (error) => {
          console.error("Geolocation error:", error);
        }
      );
    }
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        {heroImages?.map((image, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <div className="relative w-full h-full bg-gray-800">
              {isImageLoaded(image?.src || '') ? (
                <Image
                  src={image?.src || ''}
                  alt={image?.alt || 'Luxury senior living'}
                  fill
                  priority={index <= 1} // Priority for first 2 images only
                  className={`object-cover will-change-transform ${
                    animationSettings.reduceMotion 
                      ? '' 
                      : 'hero-slide-image'
                  }`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 100vw"
                  quality={imageSettings.quality}
                  loading={index > 1 ? "lazy" : "eager"}
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkbHB0f/EABUBAQEAAAAAAAAAAAAAAAAAAAAB/8QAFxEBAQEBAAAAAAAAAAAAAAAAAQARAv/aAAwDAQACEQMRAD8AvgAg"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-luxury-charcoal to-luxury-dark animate-pulse">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`w-16 h-16 border-4 border-luxury-gold border-t-transparent rounded-full ${
                      animationSettings.reduceMotion ? '' : 'animate-spin'
                    }`} />
                  </div>
                  <div className="absolute bottom-4 left-4 text-white/60 text-sm">
                    Loading {image?.title}...
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="hero-overlay" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: animationSettings.reduceMotion ? 0 : 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: animationSettings.reduceMotion ? 0 : 1, 
            ease: "easeOut" 
          }}
          className="text-center mb-12 max-w-4xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: animationSettings.reduceMotion ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              delay: animationSettings.reduceMotion ? 0 : 0.3, 
              duration: animationSettings.reduceMotion ? 0 : 1 
            }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            The <span className="text-luxury-gold">#1</span> Senior Agents Directory
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: animationSettings.reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              delay: animationSettings.reduceMotion ? 0 : 0.6, 
              duration: animationSettings.reduceMotion ? 0 : 1 
            }}
            className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed"
          >
            Discover luxury senior living properties and connect with specialized agents who understand your unique needs
          </motion.p>

          {/* Current slide indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ 
              delay: animationSettings.reduceMotion ? 0 : 0.9, 
              duration: animationSettings.reduceMotion ? 0 : 1 
            }}
            className="flex items-center justify-center gap-2 mb-8"
          >
            <span className="text-luxury-gold font-medium">
              {heroImages?.[currentSlide]?.title || 'Luxury Living'}
            </span>
          </motion.div>
        </motion.div>

        {/* Search Overlay */}
        <motion.div
          initial={{ opacity: 0, y: animationSettings.reduceMotion ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: animationSettings.reduceMotion ? 0 : 1.2, 
            duration: animationSettings.reduceMotion ? 0 : 1 
          }}
          className="search-overlay rounded-2xl p-8 w-full max-w-4xl shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-gold w-5 h-5" />
              <div className="relative">
                <Input
                  placeholder=""
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/10 border-luxury-gold/30 text-white placeholder:text-gray-300 focus:border-luxury-gold h-12"
                />
                {!searchQuery && (
                  <div className="absolute left-10 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-300">
                    <TypewriterAnimation 
                      texts={[
                        "Luxury waterfront estates...",
                        "Golf course properties...",
                        "Mountain view homes...", 
                        "Staged luxury properties...",
                        "Premium custom homes...",
                        "Executive residences..."
                      ]}
                      typingSpeed={80}
                      deletingSpeed={40}
                      pauseDuration={3000}
                    />
                  </div>
                )}
              </div>
            </div>

            <Select value={searchType} onValueChange={setSearchType}>
              <SelectTrigger className="bg-white/10 border-luxury-gold/30 text-white h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-luxury-charcoal border-luxury-gold/30">
                <SelectItem value="both" className="text-white hover:bg-luxury-gold/20">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Both Properties & Agents
                  </div>
                </SelectItem>
                <SelectItem value="properties" className="text-white hover:bg-luxury-gold/20">
                  <div className="flex items-center gap-2">
                    <Home className="w-4 h-4" />
                    Properties Only
                  </div>
                </SelectItem>
                <SelectItem value="agents" className="text-white hover:bg-luxury-gold/20">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Agents Only
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-gold w-5 h-5" />
              <div className="relative">
                <Input
                  placeholder=""
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-10 pr-32 bg-white/10 border-luxury-gold/30 text-white placeholder:text-gray-300 focus:border-luxury-gold h-12"
                />
                {!location && (
                  <div className="absolute left-10 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-300">
                    <TypewriterAnimation 
                      texts={[
                        "84060 (Amy Moody)",
                        "Salt Lake City, UT",
                        "Park City, UT",
                        "84102",
                        "84020 (Draper)",
                        "Provo, UT"
                      ]}
                      typingSpeed={100}
                      deletingSpeed={50}
                      pauseDuration={2500}
                    />
                  </div>
                )}
              </div>
              <Button
                onClick={handleGeolocation}
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-luxury-gold hover:bg-luxury-gold/20 text-xs"
              >
                Use Location
              </Button>
            </div>

            <Button
              onClick={handleSearch}
              disabled={isLoading}
              className="btn-luxury-primary h-12 text-lg font-semibold"
            >
              {isLoading ? (
                <div className="loading-spinner w-5 h-5" />
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </>
              )}
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-300">
            <span>Popular searches:</span>
            <button 
              onClick={() => setSearchQuery("luxury waterfront")}
              className="text-luxury-gold hover:underline"
            >
              Waterfront Estates
            </button>
            <button 
              onClick={() => setSearchQuery("golf course homes")}
              className="text-luxury-gold hover:underline"
            >
              Golf Course Homes
            </button>
            <button 
              onClick={() => setSearchQuery("custom luxury")}
              className="text-luxury-gold hover:underline"
            >
              Custom Luxury
            </button>
            <button 
              onClick={() => setSearchQuery("mountain homes")}
              className="text-luxury-gold hover:underline"
            >
              Mountain Homes
            </button>
          </div>
        </motion.div>

        {/* Slide indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            delay: animationSettings.reduceMotion ? 0 : 1.5, 
            duration: animationSettings.reduceMotion ? 0 : 1 
          }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2"
        >
          {heroImages?.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-luxury-gold scale-125' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
