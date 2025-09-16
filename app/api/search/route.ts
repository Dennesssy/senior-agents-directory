
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

export const dynamic = "force-dynamic";

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const searchType = searchParams.get('type') || 'both';
    const location = searchParams.get('location') || '';
    const limit = Math.min(parseInt(searchParams.get('limit') || '12'), 50);
    const offset = parseInt(searchParams.get('offset') || '0');

    const results: any = {
      agents: [],
      properties: [],
      total: 0
    };

    // Search agents
    if (searchType === 'both' || searchType === 'agents') {
      const agentWhere: any = {
        isActive: true,
        AND: []
      };

      if (query?.trim()) {
        agentWhere.AND.push({
          OR: [
            { name: { contains: query?.trim(), mode: 'insensitive' } },
            { bio: { contains: query?.trim(), mode: 'insensitive' } },
            { specialties: { hasSome: [query?.trim()] } }
          ]
        });
      }

      if (location?.trim()) {
        agentWhere.AND.push({
          OR: [
            { city: { contains: location?.trim(), mode: 'insensitive' } },
            { state: { contains: location?.trim(), mode: 'insensitive' } },
            { zipCode: { contains: location?.trim(), mode: 'insensitive' } }
          ]
        });
      }

      const agents = await prisma.agent.findMany({
        where: agentWhere,
        take: searchType === 'agents' ? limit : Math.ceil(limit / 2),
        skip: offset,
        orderBy: [
          { rating: 'desc' },
          { reviewCount: 'desc' }
        ]
      });

      results.agents = agents;
    }

    // Search properties
    if (searchType === 'both' || searchType === 'properties') {
      const propertyWhere: any = {
        isActive: true,
        AND: []
      };

      if (query?.trim()) {
        propertyWhere.AND.push({
          OR: [
            { title: { contains: query?.trim(), mode: 'insensitive' } },
            { description: { contains: query?.trim(), mode: 'insensitive' } },
            { propertyType: { contains: query?.trim(), mode: 'insensitive' } },
            { amenities: { hasSome: [query?.trim()] } }
          ]
        });
      }

      if (location?.trim()) {
        propertyWhere.AND.push({
          OR: [
            { city: { contains: location?.trim(), mode: 'insensitive' } },
            { state: { contains: location?.trim(), mode: 'insensitive' } },
            { address: { contains: location?.trim(), mode: 'insensitive' } },
            { zipCode: { contains: location?.trim(), mode: 'insensitive' } }
          ]
        });
      }

      const properties = await prisma.property.findMany({
        where: propertyWhere,
        include: {
          agent: {
            select: {
              id: true,
              name: true,
              phone: true,
              email: true
            }
          }
        },
        take: searchType === 'properties' ? limit : Math.ceil(limit / 2),
        skip: offset,
        orderBy: [
          { featured: 'desc' },
          { price: 'desc' }
        ]
      });

      results.properties = properties;
    }

    results.total = results.agents?.length + results.properties?.length;

    return NextResponse.json(results);

  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
