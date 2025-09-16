
'use client';

import { useState, useEffect } from 'react';
import { agents, searchAgents, getAgentsByZipCode } from '@/data/agents';
import AgentCard from '@/components/agent-card';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Filter } from 'lucide-react';
import TypewriterAnimation from '@/components/typewriter-animation';
import { toast } from 'sonner';

export default function AgentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [filteredAgents, setFilteredAgents] = useState(agents);
  const [isLoading, setIsLoading] = useState(false);

  // Handle URL parameters on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const zipCode = params.get('zipCode');
    const query = params.get('query');
    const locationParam = params.get('location');

    if (zipCode) {
      setLocation(zipCode);
      const results = getAgentsByZipCode(zipCode);
      setFilteredAgents(results);
      if (results.length > 0) {
        toast.success(`Showing ${results.length} agent(s) in ${zipCode}`);
      }
    } else if (query || locationParam) {
      setSearchQuery(query || '');
      setLocation(locationParam || '');
      const results = searchAgents(query || '', locationParam || '');
      setFilteredAgents(results);
    }
  }, []);

  const handleSearch = () => {
    if (!searchQuery?.trim() && !location?.trim()) {
      toast.error("Please enter search criteria");
      return;
    }

    setIsLoading(true);
    try {
      const isZipCode = /^\d{5}$/.test(location?.trim() || '');
      let results;
      
      if (isZipCode) {
        results = getAgentsByZipCode(location!.trim());
        toast.success(`Found ${results.length} agent(s) in ${location}`);
      } else {
        results = searchAgents(searchQuery, location);
        toast.success(`Found ${results.length} matching agent(s)`);
      }
      
      setFilteredAgents(results);
    } finally {
      setIsLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setLocation('');
    setFilteredAgents(agents);
    // Clear URL parameters
    window.history.replaceState({}, document.title, window.location.pathname);
  };
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="min-h-screen bg-luxury-dark">
        {/* Header */}
        <div className="bg-gradient-to-r from-luxury-dark to-luxury-charcoal py-16 pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              Featured <span className="text-luxury-gold">Senior Agents</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Connect with certified specialists who understand the unique needs of senior living and luxury retirement communities
            </p>
            
            {/* Search Bar */}
            <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
              <div className="relative flex-1">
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
                          "Search Amy Moody...",
                          "Luxury waterfront specialists...",
                          "Golf course experts...",
                          "Memory care specialists...",
                          "Mountain community agents...",
                          "55+ active living..."
                        ]}
                        typingSpeed={80}
                        deletingSpeed={40}
                        pauseDuration={3000}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="relative md:w-48">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-gold w-5 h-5" />
                <div className="relative">
                  <Input
                    placeholder=""
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="pl-10 bg-white/10 border-luxury-gold/30 text-white placeholder:text-gray-300 focus:border-luxury-gold h-12"
                  />
                  {!location && (
                    <div className="absolute left-10 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-300">
                      <TypewriterAnimation 
                        texts={[
                          "84060",
                          "Salt Lake City",
                          "Park City",
                          "84102",
                          "Draper, UT"
                        ]}
                        typingSpeed={100}
                        deletingSpeed={50}
                        pauseDuration={2500}
                      />
                    </div>
                  )}
                </div>
              </div>
              <Button 
                onClick={handleSearch}
                disabled={isLoading}
                className="btn-luxury-primary h-12 px-8"
              >
                {isLoading ? (
                  <div className="loading-spinner w-5 h-5 mr-2" />
                ) : (
                  <Search className="w-5 h-5 mr-2" />
                )}
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              {filteredAgents.length} {filteredAgents.length === agents.length ? 'Certified Senior Specialists' : 'Matching Agents'}
            </h2>
            <p className="text-gray-400">
              {filteredAgents.length === agents.length 
                ? 'All agents are verified and specialize in senior living transitions'
                : 'Filtered results based on your search criteria'
              }
            </p>
          </div>
          <div className="flex gap-2">
            {(searchQuery || location) && (
              <Button 
                variant="outline" 
                onClick={clearFilters}
                className="border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/10"
              >
                Clear Filters
              </Button>
            )}
            <Button variant="outline" className="border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/10">
              <Filter className="w-4 h-4 mr-2" />
              Filter & Sort
            </Button>
          </div>
        </div>

        {filteredAgents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-luxury-gold/10 flex items-center justify-center">
                <Search className="w-12 h-12 text-luxury-gold" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                No agents found
              </h3>
              <p className="text-gray-400 mb-6">
                Try adjusting your search criteria or browse all available agents.
              </p>
              <Button onClick={clearFilters} className="btn-luxury-primary">
                View All Agents
              </Button>
            </div>
          </div>
        )}
      </div>
      </div>
      <Footer />
    </main>
  );
}
