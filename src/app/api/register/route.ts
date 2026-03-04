import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  const { email, password, name, age, gender, place, travelDestination, travelStartDate, travelEndDate } = await request.json()

  if (!email || !password || !name || !place || !travelDestination || !travelStartDate || !travelEndDate) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const existingUser = await prisma.user.findUnique({
    where: { email }
  })

  if (existingUser) {
    return NextResponse.json({ error: 'User already exists' }, { status: 400 })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
      age,
      gender,
      place,
      travelDestination,
      travelStartDate,
      travelEndDate,
    }
  })

  return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name } })
}