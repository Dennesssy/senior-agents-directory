
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Seed Agents
  const agents = await Promise.all([
    prisma.agent.upsert({
      where: { email: 'victoria.sterling@luxurysenior.com' },
      update: {},
      create: {
        name: 'Victoria Sterling',
        email: 'victoria.sterling@luxurysenior.com',
        phone: '+1 (239) 555-0123',
        photo: 'https://i.pinimg.com/736x/12/90/b0/1290b009c10a37259ad562b0bcf4d4f8.jpg',
        bio: 'Specializing in waterfront luxury properties for discerning seniors. With over 15 years of experience, I help clients find their perfect retirement paradise.',
        specialties: ['Luxury Homes', 'Waterfront Properties', 'Golf Communities'],
        city: 'Naples',
        state: 'FL',
        zipCode: '34102',
        lat: 26.1420,
        lng: -81.7948,
        rating: 4.9,
        reviewCount: 127,
        isActive: true
      }
    }),
    
    prisma.agent.upsert({
      where: { email: 'robert.martinez@mountainliving.com' },
      update: {},
      create: {
        name: 'Robert Martinez',
        email: 'robert.martinez@mountainliving.com',
        phone: '+1 (828) 555-0456',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
        bio: 'Expert in mountain retreat communities and luxury senior living. I specialize in finding peaceful, scenic properties for active seniors.',
        specialties: ['Mountain Properties', 'Resort Communities', 'Active Living'],
        city: 'Asheville',
        state: 'NC',
        zipCode: '28801',
        lat: 35.5951,
        lng: -82.5515,
        rating: 4.8,
        reviewCount: 89,
        isActive: true
      }
    }),
    
    prisma.agent.upsert({
      where: { email: 'diana.thompson@golfsenior.com' },
      update: {},
      create: {
        name: 'Diana Thompson',
        email: 'diana.thompson@golfsenior.com',
        phone: '+1 (480) 555-0789',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
        bio: 'Leading expert in golf course senior communities across Arizona. I help golf enthusiasts find their dream retirement lifestyle.',
        specialties: ['Golf Communities', 'Active Living', 'Desert Properties'],
        city: 'Scottsdale',
        state: 'AZ',
        zipCode: '85251',
        lat: 33.4942,
        lng: -111.9261,
        rating: 5.0,
        reviewCount: 156,
        isActive: true
      }
    }),
    
    prisma.agent.upsert({
      where: { email: 'michael.chen@luxuryliving.com' },
      update: {},
      create: {
        name: 'Michael Chen',
        email: 'michael.chen@luxuryliving.com',
        phone: '+1 (305) 555-0234',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
        bio: 'Luxury real estate specialist focusing on high-end senior living communities in South Florida. I provide white-glove service to discerning clients.',
        specialties: ['Luxury Condos', 'Waterfront Living', 'Concierge Services'],
        city: 'Miami',
        state: 'FL',
        zipCode: '33131',
        lat: 25.7617,
        lng: -80.1918,
        rating: 4.7,
        reviewCount: 203,
        isActive: true
      }
    }),
    
    prisma.agent.upsert({
      where: { email: 'sarah.johnson@coastalsenior.com' },
      update: {},
      create: {
        name: 'Sarah Johnson',
        email: 'sarah.johnson@coastalsenior.com',
        phone: '+1 (843) 555-0567',
        photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
        bio: 'Coastal living expert specializing in Charleston area luxury senior properties. I help clients discover the charm of low country retirement.',
        specialties: ['Coastal Properties', 'Historic Communities', 'Luxury Homes'],
        city: 'Charleston',
        state: 'SC',
        zipCode: '29401',
        lat: 32.7765,
        lng: -79.9311,
        rating: 4.6,
        reviewCount: 142,
        isActive: true
      }
    })
  ]);

  console.log(`✅ Created ${agents.length} agents`);

  // Seed Properties
  const properties = await Promise.all([
    prisma.property.upsert({
      where: { id: 'oceanview-luxury-residences' },
      update: {},
      create: {
        id: 'oceanview-luxury-residences',
        title: 'Oceanview Luxury Residences',
        description: 'Stunning waterfront luxury condominiums with panoramic gulf views, world-class amenities, and concierge services. Perfect for sophisticated seniors seeking the ultimate in coastal living.',
        price: 1250000,
        address: '1200 Gulf Shore Blvd N',
        city: 'Naples',
        state: 'FL',
        zipCode: '34102',
        lat: 26.1420,
        lng: -81.7948,
        bedrooms: 3,
        bathrooms: 3,
        sqft: 2800,
        propertyType: 'Luxury Condo',
        amenities: ['Pool', 'Spa', 'Concierge', 'Gulf Views', 'Fitness Center', 'Private Beach'],
        images: [
          'https://media.architecturaldigest.com/photos/6647ba72a9507adf51f3b8f8/16:9/w_4992,h_2808,c_limit/Clive%20Lonstein.jpg',
          'https://runway-media-production.global.ssl.fastly.net/us/originals/2025/02/20250217_The-Inn-at-Celebration-an-Autograph-Collection-Hotel-by-Marriott_MCOCB_DroneExterior_Dusk_Waterview.jpg?width=2000&crop=16%3A9%2Coffset-x50%2Coffset-y50'
        ],
        isActive: true,
        featured: true,
        agentId: agents[0].id
      }
    }),
    
    prisma.property.upsert({
      where: { id: 'mountain-view-senior-community' },
      update: {},
      create: {
        id: 'mountain-view-senior-community',
        title: 'Mountain View Senior Community',
        description: 'Serene mountain retreat offering luxury senior living with breathtaking Blue Ridge Mountain views. Features hiking trails, spa services, and gourmet dining.',
        price: 875000,
        address: '500 Mountain Vista Drive',
        city: 'Asheville',
        state: 'NC',
        zipCode: '28801',
        lat: 35.5951,
        lng: -82.5515,
        bedrooms: 2,
        bathrooms: 2,
        sqft: 2200,
        propertyType: 'Senior Living',
        amenities: ['Hiking Trails', 'Spa Services', 'Gourmet Dining', 'Library', 'Mountain Views', 'Wellness Center'],
        images: [
          'https://media.architecturaldigest.com/photos/574f0fef1cd9644b0beb1e51/16:9/w_2560%2Cc_limit/robert-redford-sundance-utah-2.jpg'
        ],
        isActive: true,
        featured: true,
        agentId: agents[1].id
      }
    }),
    
    prisma.property.upsert({
      where: { id: 'golf-club-estates' },
      update: {},
      create: {
        id: 'golf-club-estates',
        title: 'Golf Club Estates',
        description: 'Premier golf course community featuring luxury villas with championship golf, tennis courts, and resort-style amenities in the heart of Scottsdale.',
        price: 950000,
        address: '789 Fairway Drive',
        city: 'Scottsdale',
        state: 'AZ',
        zipCode: '85251',
        lat: 33.4942,
        lng: -111.9261,
        bedrooms: 2,
        bathrooms: 2,
        sqft: 2400,
        propertyType: 'Golf Community',
        amenities: ['Championship Golf', 'Tennis Courts', 'Pool', 'Clubhouse', 'Pro Shop', 'Dining'],
        images: [
          'https://media.architecturaldigest.com/photos/60a69e11138f584014a331bf/16:9/w_2560%2Cc_limit/JamesBaigrie_WatermarkWestwood_lounge_691.jpg'
        ],
        isActive: true,
        featured: true,
        agentId: agents[2].id
      }
    }),
    
    prisma.property.upsert({
      where: { id: 'bayfront-luxury-towers' },
      update: {},
      create: {
        id: 'bayfront-luxury-towers',
        title: 'Bayfront Luxury Towers',
        description: 'Ultra-luxury high-rise living in the heart of Miami with panoramic bay and city views. Features world-class amenities and personalized concierge services.',
        price: 1850000,
        address: '1100 Biscayne Blvd',
        city: 'Miami',
        state: 'FL',
        zipCode: '33131',
        lat: 25.7617,
        lng: -80.1918,
        bedrooms: 3,
        bathrooms: 3,
        sqft: 3200,
        propertyType: 'Luxury Condo',
        amenities: ['Bay Views', 'Concierge', 'Rooftop Pool', 'Spa', 'Valet Parking', 'Wine Cellar'],
        images: [
          'https://runway-media-production.global.ssl.fastly.net/us/originals/2023/12/BestHotels2023_St-Regis-Chicago-2.jpg?width=2000&crop=16%3A9%2Coffset-x50%2Coffset-y50'
        ],
        isActive: true,
        featured: true,
        agentId: agents[3].id
      }
    }),
    
    prisma.property.upsert({
      where: { id: 'historic-charleston-manor' },
      update: {},
      create: {
        id: 'historic-charleston-manor',
        title: 'Historic Charleston Manor',
        description: 'Elegant historic mansion converted to luxury senior residences in Charleston\'s historic district. Combines southern charm with modern luxury amenities.',
        price: 1125000,
        address: '250 Meeting Street',
        city: 'Charleston',
        state: 'SC',
        zipCode: '29401',
        lat: 32.7765,
        lng: -79.9311,
        bedrooms: 2,
        bathrooms: 2,
        sqft: 2600,
        propertyType: 'Historic Community',
        amenities: ['Historic District', 'Gardens', 'Library', 'Dining Room', 'Courtyard', 'Butler Service'],
        images: [
          'https://runway-media-production.global.ssl.fastly.net/us/originals/2024/02/20240208_Orlando-Conrad_SHull_83.jpg?width=2000&crop=16%3A9%2Coffset-x50%2Coffset-y50'
        ],
        isActive: true,
        featured: false,
        agentId: agents[4].id
      }
    })
  ]);

  console.log(`✅ Created ${properties.length} properties`);

  // Seed sample contacts
  await prisma.contact.create({
    data: {
      name: 'Sample Inquiry',
      email: 'sample@example.com',
      phone: '+1 (555) 123-4567',
      subject: 'Interested in Waterfront Properties',
      message: 'I am interested in learning more about luxury waterfront senior living communities.',
      userType: 'senior',
      status: 'new'
    }
  });

  console.log('✅ Created sample contact');
  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
