import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, level, xp, coins, petType, petEnergy, completedSessions, focusedMinutesToday } = body

    // Extract client IP address securely
    const forwardedFor = req.headers.get('x-forwarded-for')
    const realIp = req.headers.get('x-real-ip')
    const cfConnectingIp = req.headers.get('cf-connecting-ip')

    const clientIp =
      cfConnectingIp ||
      (forwardedFor ? forwardedFor.split(',')[0].trim() : null) ||
      realIp ||
      '127.0.0.1'

    if (email) {
      // Upsert User profile with IP Address logging
      const user = await prisma.user.upsert({
        where: { email },
        update: {
          level: level || 1,
          xp: xp || 0,
          coins: coins || 50,
          petType: petType || 'shiba',
          petEnergy: petEnergy || 80,
          completedSessions: completedSessions || 0,
          focusedMinutesToday: focusedMinutesToday || 0,
          lastLoginIp: clientIp,
          ipAddress: clientIp,
        },
        create: {
          email,
          level: level || 1,
          xp: xp || 0,
          coins: coins || 50,
          petType: petType || 'shiba',
          petEnergy: petEnergy || 80,
          completedSessions: completedSessions || 0,
          focusedMinutesToday: focusedMinutesToday || 0,
          ipAddress: clientIp,
          lastLoginIp: clientIp,
        },
      })

      return NextResponse.json({ success: true, userId: user.id, ip: clientIp })
    }

    return NextResponse.json({ success: true, ip: clientIp })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Database sync failed' }, { status: 500 })
  }
}
