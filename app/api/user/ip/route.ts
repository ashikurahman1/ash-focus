import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
  // Extract client IP address safely from headers
  const forwardedFor = req.headers.get('x-forwarded-for')
  const realIp = req.headers.get('x-real-ip')
  const cfConnectingIp = req.headers.get('cf-connecting-ip')

  const clientIp =
    cfConnectingIp ||
    (forwardedFor ? forwardedFor.split(',')[0].trim() : null) ||
    realIp ||
    '127.0.0.1'

  // Extract Geo-IP country headers from Vercel / Cloudflare
  const cfCountry = req.headers.get('cf-ipcountry')
  const vercelCountry = req.headers.get('x-vercel-ip-country')

  let country = (cfCountry || vercelCountry || '').toUpperCase()

  // For localhost or BD IP ranges, default to BD
  if (!country || country === 'XX') {
    if (clientIp.startsWith('103.') || clientIp.startsWith('119.') || clientIp === '127.0.0.1' || clientIp === '::1') {
      country = 'BD'
    } else {
      country = 'US'
    }
  }

  const userAgent = req.headers.get('user-agent') || 'Unknown'

  return NextResponse.json({
    ip: clientIp,
    country, // e.g. "BD" or "US"
    userAgent,
    timestamp: new Date().toISOString(),
    status: 'secured',
  })
}
