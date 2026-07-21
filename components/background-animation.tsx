'use client'

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ENVIRONMENTS, type EnvironmentId } from './environment-selector'

interface BackgroundAnimationProps {
  accent: string
  environment: EnvironmentId
}

export function BackgroundAnimation({ accent, environment }: BackgroundAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    // Particle definitions based on active environment
    interface Particle {
      x: number
      y: number
      size: number
      speedY: number
      speedX: number
      opacity: number
      color: string
    }

    const particles: Particle[] = []
    const particleCount = environment === 'cyberpunk-rain' ? 120 : 60

    const activeEnv = ENVIRONMENTS.find((e) => e.id === environment)
    const primaryColor = activeEnv?.accentColor || accent

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * (environment === 'cyberpunk-rain' ? 12 : 3) + 1,
        speedY:
          environment === 'cyberpunk-rain'
            ? Math.random() * 10 + 12
            : (Math.random() - 0.5) * 0.8,
        speedX:
          environment === 'cyberpunk-rain'
            ? -1.5
            : (Math.random() - 0.5) * 0.6,
        opacity: Math.random() * 0.7 + 0.3,
        color: primaryColor,
      })
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      particles.forEach((p) => {
        ctx.beginPath()

        if (environment === 'cyberpunk-rain') {
          // Rain drop streaks
          ctx.strokeStyle = `rgba(180, 230, 255, ${p.opacity * 0.6})`
          ctx.lineWidth = 1.5
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.x + p.speedX * 2, p.y + p.size * 2)
          ctx.stroke()
        } else if (environment === 'forest-cabin') {
          // Floating glowing fireflies
          ctx.fillStyle = `rgba(255, 230, 150, ${p.opacity})`
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
        } else if (environment === 'space-nebula') {
          // Twinkling stars
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
          ctx.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2)
          ctx.fill()
        } else {
          // Warm coffee steam particles
          ctx.fillStyle = `rgba(245, 158, 11, ${p.opacity * 0.3})`
          ctx.arc(p.x, p.y, p.size * 1.2, 0, Math.PI * 2)
          ctx.fill()
        }

        // Update Position
        p.x += p.speedX
        p.y += p.speedY

        // Wrap boundaries
        if (p.y > height) {
          p.y = -20
          p.x = Math.random() * width
        }
        if (p.y < -20) p.y = height + 20
        if (p.x > width) p.x = 0
        if (p.x < 0) p.x = width
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [environment, accent])

  const activeEnv = ENVIRONMENTS.find((e) => e.id === environment)
  const gradientClass = activeEnv?.gradient || 'from-zinc-900 via-zinc-950 to-black'

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass} transition-all duration-1000`} />

      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      {/* Dynamic Glow Orbs */}
      <motion.div
        className="absolute -left-[10%] top-[-15%] h-[60vh] w-[60vh] rounded-full blur-[130px]"
        style={{ backgroundColor: activeEnv?.accentColor || accent, opacity: 0.2 }}
        animate={{ x: [0, 50, -30, 0], y: [0, 30, 10, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-radial-vignette opacity-50" />
    </div>
  )
}
