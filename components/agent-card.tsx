
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Star, Award, Languages } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader } from './ui/card';
import type { Agent } from '@/data/agents';

interface AgentCardProps {
  agent: Agent;
  showContactDetails?: boolean;
}

export default function AgentCard({ agent, showContactDetails = true }: AgentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <Card className="luxury-card hover:border-luxury-gold/40 transition-all duration-300 group">
        <CardHeader className="p-6">
          <div className="flex items-start gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full overflow-hidden">
                <Image
                  src={agent.image}
                  alt={agent.name}
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-luxury-gold rounded-full flex items-center justify-center">
                <Award className="w-3 h-3 text-luxury-dark" />
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="font-display text-xl font-semibold text-white mb-1">
                {agent.name}
              </h3>
              <p className="text-luxury-gold font-medium mb-2">{agent.title}</p>
              <p className="text-gray-400 text-sm mb-2">{agent.company}</p>
              
              <div className="flex items-center gap-2 text-sm text-gray-300 mb-3">
                <MapPin className="w-4 h-4" />
                <span>{agent.location}</span>
                <span className="text-luxury-gold">({agent.zipCode})</span>
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-luxury-gold fill-current" />
                  <span className="text-white font-medium">{agent.rating}</span>
                </div>
                <span className="text-gray-400 text-sm">({agent.reviews} reviews)</span>
                <span className="text-luxury-gold text-sm">{agent.experience}+ years</span>
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-6 pt-0">
          {/* Specialties */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {agent.specialties.slice(0, 3).map((specialty, index) => (
                <Badge 
                  key={index} 
                  variant="secondary"
                  className="bg-luxury-gold/10 text-luxury-gold border-luxury-gold/20"
                >
                  {specialty}
                </Badge>
              ))}
              {agent.specialties.length > 3 && (
                <Badge variant="outline" className="border-luxury-gold/30 text-gray-400">
                  +{agent.specialties.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          {/* Bio */}
          <p className="text-gray-400 text-sm mb-4 line-clamp-3">
            {agent.bio}
          </p>

          {/* Certifications */}
          <div className="mb-4">
            <div className="flex items-center gap-2 text-sm">
              <Award className="w-4 h-4 text-luxury-gold" />
              <span className="text-gray-400">Certifications:</span>
              <div className="flex gap-1">
                {agent.certifications.map((cert, index) => (
                  <span key={index} className="text-luxury-gold font-medium">
                    {cert}{index < agent.certifications.length - 1 ? ',' : ''}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Languages */}
          {agent.languages.length > 1 && (
            <div className="mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Languages className="w-4 h-4 text-luxury-gold" />
                <span className="text-gray-400">Languages:</span>
                <span className="text-white">{agent.languages.join(', ')}</span>
              </div>
            </div>
          )}

          {/* Contact Details */}
          {showContactDetails && (
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-luxury-gold" />
                <a 
                  href={`tel:${agent.phone}`}
                  className="text-white hover:text-luxury-gold transition-colors"
                >
                  {agent.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-luxury-gold" />
                <a 
                  href={`mailto:${agent.email}`}
                  className="text-white hover:text-luxury-gold transition-colors break-all"
                >
                  {agent.email}
                </a>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button 
              className="btn-luxury-primary flex-1"
              onClick={() => window.location.href = `tel:${agent.phone}`}
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
            <Button 
              variant="outline" 
              className="border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/10 flex-1"
              onClick={() => window.location.href = `mailto:${agent.email}`}
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
