
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { 
  MapPin, 
  Star, 
  Phone, 
  Mail, 
  Bed, 
  Bath, 
  Square, 
  Users,
  Award,
  Clock
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

export default function FeaturedSection() {
  const featuredProperties = [
    {
      id: 1,
      title: "Oceanview Luxury Residences",
      price: 1250000,
      location: "Naples, FL",
      bedrooms: 3,
      bathrooms: 3,
      sqft: 2800,
      image: "https://media.architecturaldigest.com/photos/6647ba72a9507adf51f3b8f8/16:9/w_4992,h_2808,c_limit/Clive%20Lonstein.jpg",
      amenities: ["Pool", "Spa", "Concierge", "Golf"],
      type: "Luxury Condo"
    },
    {
      id: 2,
      title: "Mountain View Senior Community",
      price: 875000,
      location: "Asheville, NC",
      bedrooms: 2,
      bathrooms: 2,
      sqft: 2200,
      image: "https://media.architecturaldigest.com/photos/574f0fef1cd9644b0beb1e51/16:9/w_2560%2Cc_limit/robert-redford-sundance-utah-2.jpg",
      amenities: ["Hiking", "Spa", "Library", "Dining"],
      type: "Senior Living"
    },
    {
      id: 3,
      title: "Golf Club Estates",
      price: 950000,
      location: "Scottsdale, AZ",
      bedrooms: 2,
      bathrooms: 2.5,
      sqft: 2400,
      image: "https://media.architecturaldigest.com/photos/60a69e11138f584014a331bf/16:9/w_2560%2Cc_limit/JamesBaigrie_WatermarkWestwood_lounge_691.jpg",
      amenities: ["Golf", "Tennis", "Pool", "Clubhouse"],
      type: "Golf Community"
    }
  ];

  const featuredAgents = [
    {
      id: 1,
      name: "Victoria Sterling",
      specialties: ["Luxury Homes", "Waterfront", "Golf Communities"],
      location: "Naples, FL",
      rating: 4.9,
      reviews: 127,
      phone: "+1 (239) 555-0123",
      email: "victoria@luxuryseniorliving.com",
      image: "https://i.pinimg.com/564x/34/8d/3a/348d3ae65d77b33db3d1aa10e45f1f32.jpg",
      experience: "15+ years",
      bio: "Specializing in waterfront luxury properties for discerning seniors."
    },
    {
      id: 2,
      name: "Robert Martinez",
      specialties: ["Mountain Properties", "Resort Communities"],
      location: "Asheville, NC",
      rating: 4.8,
      reviews: 89,
      phone: "+1 (828) 555-0456",
      email: "robert@mountainliving.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      experience: "12+ years",
      bio: "Expert in mountain retreat communities and luxury senior living."
    },
    {
      id: 3,
      name: "Diana Thompson",
      specialties: ["Golf Communities", "Active Living"],
      location: "Scottsdale, AZ",
      rating: 5.0,
      reviews: 156,
      phone: "+1 (480) 555-0789",
      email: "diana@golfseniorliving.com",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      experience: "18+ years",
      bio: "Leading expert in golf course senior communities across Arizona."
    }
  ];

  return (
    <section className="py-24 bg-luxury-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Properties */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Featured <span className="text-luxury-gold">Properties</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover exceptional luxury senior living properties in prime locations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties?.map((property, index) => (
              <motion.div
                key={property?.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="luxury-card overflow-hidden hover:shadow-2xl transition-all duration-500 group hover:border-luxury-gold/30">
                  <div className="relative aspect-video overflow-hidden bg-gray-800">
                    <Image
                      src={property?.image || ''}
                      alt={property?.title || 'Property'}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-luxury-gold text-luxury-dark font-semibold">
                        {property?.type || 'Property'}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="bg-black/80 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        ${(property?.price || 0).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-luxury-gold transition-colors">
                      {property?.title || 'Property Title'}
                    </h3>
                    
                    <div className="flex items-center gap-1 text-gray-300 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span>{property?.location || 'Location'}</span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                      <div className="flex items-center gap-1">
                        <Bed className="w-4 h-4" />
                        <span>{property?.bedrooms || 0} bed</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="w-4 h-4" />
                        <span>{property?.bathrooms || 0} bath</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Square className="w-4 h-4" />
                        <span>{(property?.sqft || 0).toLocaleString()} sqft</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {property?.amenities?.slice(0, 3)?.map((amenity, i) => (
                        <Badge key={i} variant="secondary" className="text-xs bg-luxury-gold/20 text-luxury-gold border-luxury-gold/30">
                          {amenity || 'Amenity'}
                        </Badge>
                      ))}
                    </div>

                    <Button className="w-full btn-luxury-primary">
                      View Details
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Featured Agents */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Featured <span className="text-luxury-gold">Agents</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Connect with our top-rated senior real estate specialists
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredAgents?.map((agent, index) => (
              <motion.div
                key={agent?.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="luxury-card p-6 text-center hover:shadow-2xl transition-all duration-500 group hover:border-luxury-gold/30">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="w-24 h-24 bg-gray-600 rounded-full overflow-hidden">
                      <Image
                        src={agent?.image || ''}
                        alt={agent?.name || 'Agent'}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="96px"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2">
                      <div className="w-8 h-8 bg-luxury-gold rounded-full flex items-center justify-center">
                        <Award className="w-4 h-4 text-luxury-dark" />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-luxury-gold transition-colors">
                    {agent?.name || 'Agent Name'}
                  </h3>

                  <div className="flex items-center justify-center gap-1 mb-3">
                    <div className="flex">
                      {[...Array(5)]?.map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${
                            i < Math.floor(agent?.rating || 0) 
                              ? 'text-luxury-gold fill-current' 
                              : 'text-gray-400'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-300 ml-2">
                      {agent?.rating || 0} ({agent?.reviews || 0} reviews)
                    </span>
                  </div>

                  <div className="flex items-center justify-center gap-1 text-gray-300 mb-3">
                    <MapPin className="w-4 h-4" />
                    <span>{agent?.location || 'Location'}</span>
                  </div>

                  <div className="flex items-center justify-center gap-1 text-gray-300 mb-4">
                    <Clock className="w-4 h-4" />
                    <span>{agent?.experience || '0+ years'}</span>
                  </div>

                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {agent?.bio || 'Professional agent bio'}
                  </p>

                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {agent?.specialties?.slice(0, 2)?.map((specialty, i) => (
                      <Badge key={i} variant="secondary" className="text-xs bg-luxury-gold/20 text-luxury-gold border-luxury-gold/30">
                        {specialty || 'Specialty'}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className="flex-1 btn-luxury-primary"
                      onClick={() => window.open(`tel:${agent?.phone}`, '_self')}
                    >
                      <Phone className="w-4 h-4 mr-1" />
                      Call
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/20"
                      onClick={() => window.open(`mailto:${agent?.email}`, '_self')}
                    >
                      <Mail className="w-4 h-4 mr-1" />
                      Email
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button 
              className="btn-luxury-primary px-8 py-3 text-lg"
              onClick={() => document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View All Agents
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
