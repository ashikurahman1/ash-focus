import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { method, phone, trxId, email } = body

    if (!phone || !trxId) {
      return NextResponse.json({ success: false, error: 'Phone and TrxID are required' }, { status: 400 })
    }

    // Extract client IP address safely
    const forwardedFor = req.headers.get('x-forwarded-for')
    const realIp = req.headers.get('x-real-ip')
    const cfConnectingIp = req.headers.get('cf-connecting-ip')

    const clientIp =
      cfConnectingIp ||
      (forwardedFor ? forwardedFor.split(',')[0].trim() : null) ||
      realIp ||
      '127.0.0.1'

    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    const telegramText = `🔔 *NEW ashfocus.co PRO PAYMENT SUBMISSION!*
────────────────────────
💳 *Method:* ${method === 'bkash_manual' ? 'bKash (৳450 BDT)' : 'Nagad (৳450 BDT)'}
📱 *Sender Phone:* \`${phone}\`
🔑 *Transaction ID (TrxID):* \`${trxId}\`
📧 *User Email:* ${email || 'Guest User'}
🌐 *User IP:* \`${clientIp}\`
🕒 *Time:* ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Dhaka' })}
────────────────────────
👉 Verify TrxID on your bKash/Nagad Merchant App and approve PRO access!`

    // If Telegram Bot Token is configured, send HTTP request to Telegram Bot API
    if (botToken && botToken !== 'your_telegram_bot_token_here' && chatId) {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramText,
          parse_mode: 'Markdown',
        }),
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Payment notification sent to Telegram Bot successfully',
      trxId,
      ip: clientIp,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to send Telegram notification' }, { status: 500 })
  }
}
