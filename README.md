# AshFocus: Pomodoro Timer & Focus Workspace

A Pomodoro timer that makes focusing feel a bit like a game. Pick a theme, mix some background sounds, and earn XP and coins for every focus session you finish.

**Live demo:** https://ashfocus.vercel.app

![AshFocus focus screen](docs/screenshots/focus.jpg)

---

## Features

- **Pomodoro timer:** Focus (25 min), Short Break (5 min) and Long Break (15 min, after every 4 focus sessions). All times can be changed in Settings
- **Auto-start, ticking sound, notifications and a daily goal**, all saved in the browser
- **Ambient sound mixer:** rain, white noise, brown noise and more, generated live with the **Web Audio API** (no audio files to download)
- **Themes** such as Cyberpunk Rain and Cozy Pixel Cafe, with animated backgrounds
- **Gamification:** XP, levels, coins, daily quests, a pet companion and a theme shop
- **Focus tools:** task input, checklist, scratchpad, distraction ("urges") logger and strict mode
- **Keyboard shortcuts:** `Space` start/pause · `S` skip · `R` reset · `Z` zen mode
- Works on mobile

| Long break (Pixel Cafe theme) | Sound mixer |
| --- | --- |
| ![Long break](docs/screenshots/long-break-pixel-cafe.jpg) | ![Sound mixer](docs/screenshots/sound-mixer.jpg) |
| **Theme shop** | **Daily quests** |
| ![Theme shop](docs/screenshots/theme-shop.jpg) | ![Daily quests](docs/screenshots/daily-quests.jpg) |

<img src="docs/screenshots/mobile.jpg" alt="Mobile view" width="260">

## How it works

- `hooks/use-pomodoro.ts` runs the timer and session cycle and saves settings, stats and the current task in `localStorage`. The daily counter resets when the date changes.
- `lib/ambient-audio.ts` and `lib/sound-mixer.ts` build each sound from noise buffers, filters and LFOs in an `AudioContext`, with a gain node per channel for mixing.
- `lib/gamification.ts` handles XP, levels, coins and quests on the client.
- Optional backend (Next.js route handlers + Prisma + PostgreSQL): `/api/user/sync` saves a logged-in user's progress.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui · Motion · Web Audio API · Prisma · PostgreSQL · Vercel Analytics

## Run it locally

```bash
git clone https://github.com/ashikurahman1/ash-focus.git
cd ash-focus
npm install
cp .env.example .env   # only needed for the database / login features
npm run dev
```

Open http://localhost:3000. The timer, sounds and themes work without a database.

## Project structure

```
app/          # page, layout, SEO (robots, sitemap) and API routes
components/   # timer, controls, modals (shop, quests, settings, ...) and ui/
hooks/        # use-pomodoro, use-ambient
lib/          # pomodoro logic, audio engine, gamification, prisma client
prisma/       # database schema
```

## Known limitations and next steps

- [ ] `/api/user/sync` trusts the email sent by the client. It needs a real session check (NextAuth) before it writes to the database
- [ ] Payments are manual (bKash/Nagad TrxID sent to a Telegram bot) and PRO access is approved by hand
- [ ] Some panels (globe, leaderboard, study rooms) show demo data, not live users
- [ ] Unit tests for the timer logic in `lib/pomodoro.ts`
