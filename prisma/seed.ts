import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Clean up existing data
  await prisma.tripUser.deleteMany({})
  await prisma.trip.deleteMany({})
  await prisma.userLocation.deleteMany({})
  await prisma.user.deleteMany({})
  await prisma.place.deleteMany({})

  const places = [
    { name: 'Thiruvananthapuram', lat: 8.5241, lng: 76.9366 },
    { name: 'Kochi', lat: 9.9312, lng: 76.2673 },
    { name: 'Kozhikode', lat: 11.2588, lng: 75.7804 },
    { name: 'Kollam', lat: 8.8932, lng: 76.6141 },
    { name: 'Thrissur', lat: 10.5276, lng: 76.2144 },
    { name: 'Kannur', lat: 11.8745, lng: 75.3704 },
    { name: 'Alappuzha', lat: 9.4981, lng: 76.3388 },
    { name: 'Palakkad', lat: 10.7867, lng: 76.6548 },
    { name: 'Malappuram', lat: 11.0732, lng: 76.0737 },
    { name: 'Idukki', lat: 9.9189, lng: 76.9778 },
    { name: 'Wayanad', lat: 11.6854, lng: 76.1320 },
    { name: 'Kasaragod', lat: 12.4996, lng: 74.9866 },
    { name: 'Kottayam', lat: 9.5916, lng: 76.5222 },
    { name: 'Pathanamthitta', lat: 9.2648, lng: 76.7870 },
    { name: 'Ernakulam', lat: 9.9816, lng: 76.2999 },
  ]

  for (const place of places) {
    await prisma.place.create({
      data: place
    })
  }

  // Demo users
  const users = [
    { email: 'alice@example.com', name: 'Alice Johnson', password: 'password123', age: 28, gender: 'Female', place: 'Kochi', travelDestination: 'Munnar', travelStartDate: '2026-02-01', travelEndDate: '2026-02-07' },
    { email: 'bob@example.com', name: 'Bob Smith', password: 'password123', age: 32, gender: 'Male', place: 'Thiruvananthapuram', travelDestination: 'Kovalam', travelStartDate: '2026-02-05', travelEndDate: '2026-02-12' },
    { email: 'charlie@example.com', name: 'Charlie Brown', password: 'password123', age: 25, gender: 'Male', place: 'Kozhikode', travelDestination: 'Wayanad', travelStartDate: '2026-02-10', travelEndDate: '2026-02-17' },
  ]

  for (const userData of users) {
    const hashedPassword = await bcrypt.hash(userData.password, 10)
    const user = await prisma.user.create({
      data: {
        email: userData.email,
        name: userData.name,
        password: hashedPassword,
        age: userData.age,
        gender: userData.gender,
        place: userData.place,
        travelDestination: userData.travelDestination,
        travelStartDate: userData.travelStartDate,
        travelEndDate: userData.travelEndDate,
      }
    })

    // Add location
    await prisma.userLocation.create({
      data: {
        userId: user.id,
        lat: 8.5 + Math.random() * 4, // Random in Kerala
        lng: 76 + Math.random() * 1,
      }
    })
  }

  // Demo trips
  const trips = [
    {
      title: 'Backpacking in Munnar',
      description: 'Join me for a 5-day trek through the hills of Munnar. Perfect for nature lovers!',
      location: 'Munnar',
      lat: 10.0889,
      lng: 77.0595,
      userEmail: 'alice@example.com'
    },
    {
      title: 'Beach Hopping in Kovalam',
      description: 'Explore the beautiful beaches of Kovalam. Stay in beach resorts and enjoy seafood.',
      location: 'Kovalam',
      lat: 8.4004,
      lng: 76.9787,
      userEmail: 'bob@example.com'
    },
    {
      title: 'Cultural Tour of Fort Kochi',
      description: 'Discover the history and culture of Fort Kochi with guided tours and local cuisine.',
      location: 'Kochi',
      lat: 9.9312,
      lng: 76.2673,
      userEmail: 'charlie@example.com'
    },
  ]

  for (const tripData of trips) {
    const user = await prisma.user.findUnique({ where: { email: tripData.userEmail } })
    if (user) {
      await prisma.trip.create({
        data: {
          title: tripData.title,
          description: tripData.description,
          location: tripData.location,
          lat: tripData.lat,
          lng: tripData.lng,
          userId: user.id,
        }
      })
    }
  }

  // Additional demo travel partners with Kerala names
  const travelPartners = [
    { email: 'ananya@example.com', name: 'Ananya Nair', password: 'password123', age: 26, gender: 'Female', place: 'Kochi', travelDestination: 'Munnar', travelStartDate: '2026-02-01', travelEndDate: '2026-02-07' },
    { email: 'arjun@example.com', name: 'Arjun Menon', password: 'password123', age: 29, gender: 'Male', place: 'Thiruvananthapuram', travelDestination: 'Munnar', travelStartDate: '2026-02-02', travelEndDate: '2026-02-08' },
    { email: 'priya@example.com', name: 'Priya Sharma', password: 'password123', age: 24, gender: 'Female', place: 'Kozhikode', travelDestination: 'Kovalam', travelStartDate: '2026-02-05', travelEndDate: '2026-02-12' },
    { email: 'aditya@example.com', name: 'Aditya Kumar', password: 'password123', age: 31, gender: 'Male', place: 'Alappuzha', travelDestination: 'Munnar', travelStartDate: '2026-02-03', travelEndDate: '2026-02-09' },
    { email: 'maya@example.com', name: 'Maya Patel', password: 'password123', age: 27, gender: 'Female', place: 'Thrissur', travelDestination: 'Wayanad', travelStartDate: '2026-02-10', travelEndDate: '2026-02-17' },
    { email: 'rohan@example.com', name: 'Rohan Gupta', password: 'password123', age: 30, gender: 'Male', place: 'Kannur', travelDestination: 'Kovalam', travelStartDate: '2026-02-06', travelEndDate: '2026-02-13' },
    { email: 'sana@example.com', name: 'Sana Khan', password: 'password123', age: 25, gender: 'Female', place: 'Kottayam', travelDestination: 'Fort Kochi', travelStartDate: '2026-02-08', travelEndDate: '2026-02-15' },
    { email: 'vikram@example.com', name: 'Vikram Singh', password: 'password123', age: 33, gender: 'Male', place: 'Palakkad', travelDestination: 'Munnar', travelStartDate: '2026-02-04', travelEndDate: '2026-02-10' },
  ]

  for (const partnerData of travelPartners) {
    const hashedPassword = await bcrypt.hash(partnerData.password, 10)
    await prisma.user.create({
      data: {
        email: partnerData.email,
        name: partnerData.name,
        password: hashedPassword,
        age: partnerData.age,
        gender: partnerData.gender,
        place: partnerData.place,
        travelDestination: partnerData.travelDestination,
        travelStartDate: partnerData.travelStartDate,
        travelEndDate: partnerData.travelEndDate,
      }
    })
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })