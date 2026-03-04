import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const locations = await prisma.userLocation.findMany({
    include: { user: { select: { name: true } } }
  })
  return NextResponse.json(locations)
}