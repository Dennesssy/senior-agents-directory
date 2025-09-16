
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tv, Play, Search, Home, MapPin, Star } from 'lucide-react';
import Image from 'next/image';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';

export default function PropertiesPage() {
  const sampleProperties = [
    {
      id: 1,
      title: "Luxury Waterfront Senior Community",
      location: "Salt Lake City, UT",
      price: "$750,000 - $1,200,000",
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=600&fit=crop",
      bedrooms: "2-3",
      bathrooms: "2-3",
      amenities: ["Pool", "Golf Course", "Spa", "Dining"]
    },
    {
      id: 2,
      title: "Mountain View Luxury Condos",
      location: "Park City, UT", 
      price: "$950,000 - $1,800,000",
      image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800&h=600&fit=crop",
      bedrooms: "1-3",
      bathrooms: "1-2",
      amenities: ["Ski Access", "Concierge", "Fitness Center", "Wine Cellar"]
    },
    {
      id: 3,
      title: "Active Adult Resort Community",
      location: "St. George, UT",
      price: "$450,000 - $850,000", 
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      bedrooms: "2-4",
      bathrooms: "2-3",
      amenities: ["Tennis Courts", "Clubhouse", "Walking Trails", "Pool"]
    }
  ];

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="min-h-screen bg-luxury-dark">
        {/* Header */}
        <div className="bg-gradient-to-r from-luxury-dark to-luxury-charcoal py-16 pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              Luxury <span className="text-luxury-gold">Properties</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Discover exceptional senior living properties featured on Roku TV and available nationwide
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Roku TV Navigation Instructions */}
        <Card className="luxury-card mb-12 border-2 border-luxury-gold/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-luxury-gold text-2xl">
              <Tv className="w-8 h-8" />
              Watch Properties on Roku TV
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  How to Navigate to Our Roku TV Channel
                </h3>
                <div className="space-y-4 text-gray-300">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-luxury-gold rounded-full flex items-center justify-center text-luxury-dark font-bold text-sm">
                      1
                    </div>
                    <div>
                      <p className="font-semibold text-white">Turn on your Roku device</p>
                      <p className="text-sm">Navigate to your Roku home screen</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-luxury-gold rounded-full flex items-center justify-center text-luxury-dark font-bold text-sm">
                      2
                    </div>
                    <div>
                      <p className="font-semibold text-white">Open the Roku Channel Store</p>
                      <p className="text-sm">Look for "Streaming Channels" or use the search function</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-luxury-gold rounded-full flex items-center justify-center text-luxury-dark font-bold text-sm">
                      3
                    </div>
                    <div>
                      <p className="font-semibold text-white">Search for "Senior Agents Directory"</p>
                      <p className="text-sm">Type in our channel name or browse Real Estate categories</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-luxury-gold rounded-full flex items-center justify-center text-luxury-dark font-bold text-sm">
                      4
                    </div>
                    <div>
                      <p className="font-semibold text-white">Add & Launch the Channel</p>
                      <p className="text-sm">Install our free channel and start browsing luxury properties</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-luxury-gold/10 rounded-lg border border-luxury-gold/20">
                  <p className="text-luxury-gold font-medium mb-2">Quick Access Code:</p>
                  <p className="text-white font-mono text-lg">Channel Code: SeniorAgents2024</p>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-luxury-charcoal to-luxury-dark rounded-lg border border-luxury-gold/20 flex items-center justify-center">
                  <div className="text-center">
                    <Play className="w-16 h-16 text-luxury-gold mx-auto mb-4" />
                    <p className="text-white font-semibold">Watch Property Tours</p>
                    <p className="text-gray-400 text-sm">Available 24/7 on Roku TV</p>
                  </div>
                </div>
                <Badge className="absolute top-4 right-4 bg-red-600 text-white">
                  LIVE
                </Badge>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button className="btn-luxury-primary">
                <Tv className="w-4 h-4 mr-2" />
                Learn More About Roku TV
              </Button>
              <Button variant="outline" className="border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/10">
                <Play className="w-4 h-4 mr-2" />
                Watch Demo Video
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Featured Properties */}
        <div className="mb-8">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Featured Properties
          </h2>
          <p className="text-gray-400 mb-8">
            Premium senior living properties as featured on our Roku TV channel
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sampleProperties.map((property) => (
            <Card key={property.id} className="luxury-card group hover:border-luxury-gold/40 transition-all duration-300">
              <div className="relative overflow-hidden rounded-t-lg">
                <Image
                  src={property.image}
                  alt={property.title}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-luxury-gold text-luxury-dark">
                  Featured on Roku TV
                </Badge>
              </div>
              
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold text-white mb-2">
                  {property.title}
                </h3>
                <div className="flex items-center gap-2 text-gray-400 mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{property.location}</span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-luxury-gold font-semibold text-lg">
                    {property.price}
                  </span>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span>{property.bedrooms} bed</span>
                    <span>{property.bathrooms} bath</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {property.amenities.slice(0, 3).map((amenity, index) => (
                    <Badge 
                      key={index}
                      variant="secondary"
                      className="bg-luxury-gold/10 text-luxury-gold border-luxury-gold/20"
                    >
                      {amenity}
                    </Badge>
                  ))}
                  {property.amenities.length > 3 && (
                    <Badge variant="outline" className="border-luxury-gold/30 text-gray-400">
                      +{property.amenities.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button className="btn-luxury-primary flex-1">
                    <Home className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                  <Button variant="outline" className="border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/10">
                    <Tv className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="luxury-card">
            <CardContent className="p-8">
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                Ready to Find Your Perfect Property?
              </h3>
              <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                Browse our complete collection of luxury senior living properties on Roku TV 
                or connect with one of our certified specialists today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="btn-luxury-primary">
                  <Search className="w-4 h-4 mr-2" />
                  Browse All Properties
                </Button>
                <Button variant="outline" className="border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/10">
                  <Tv className="w-4 h-4 mr-2" />
                  Watch on Roku TV
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      </div>
      <Footer />
    </main>
  );
}
