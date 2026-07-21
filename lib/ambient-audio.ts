export type SoundId =
  | 'lofi'
  | 'rain'
  | 'forest'
  | 'whiteNoise'
  | 'cafe'
  | 'ocean'
  | 'fireplace'
  | 'night'
  | 'brownNoise'
  | 'thunder'

export interface SoundOption {
  id: SoundId
  name: string
  description: string
}

export const SOUND_OPTIONS: SoundOption[] = [
  { id: 'lofi', name: 'Lofi Chill', description: 'Warm pad + vinyl crackle' },
  { id: 'rain', name: 'Soft Rain', description: 'Gentle rainfall' },
  { id: 'thunder', name: 'Thunderstorm', description: 'Rain with distant rumbles' },
  { id: 'ocean', name: 'Ocean Waves', description: 'Rolling surf' },
  { id: 'forest', name: 'Forest Birds', description: 'Wind and birdsong' },
  { id: 'night', name: 'Night Crickets', description: 'Calm summer night' },
  { id: 'fireplace', name: 'Fireplace', description: 'Crackling embers' },
  { id: 'cafe', name: 'Cozy Cafe', description: 'Ambient murmur' },
  { id: 'whiteNoise', name: 'White Noise', description: 'Steady focus hiss' },
  { id: 'brownNoise', name: 'Brown Noise', description: 'Deep, warm rumble' },
]

function makeNoiseBuffer(ctx: AudioContext, seconds = 2): AudioBuffer {
  const length = ctx.sampleRate * seconds
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1
  }
  return buffer
}

/**
 * A fully client-side ambient sound engine built on the Web Audio API.
 * Each sound is synthesized procedurally, so the app needs no external audio files.
 */
export class AmbientEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private nodes: AudioNode[] = []
  private timers: number[] = []
  private current: SoundId | null = null
  private volume = 0.6
  private muted = false

  private ensureContext() {
    if (!this.ctx) {
      const Ctor: typeof AudioContext =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new Ctor()
      this.master = this.ctx.createGain()
      this.master.gain.value = 0
      this.master.connect(this.ctx.destination)
    }
    return this.ctx
  }

  private targetGain() {
    return this.muted ? 0 : this.volume
  }

  private clearNodes() {
    this.timers.forEach((t) => window.clearInterval(t))
    this.timers = []
    this.nodes.forEach((n) => {
      try {
        if ('stop' in n && typeof (n as AudioScheduledSourceNode).stop === 'function') {
          ;(n as AudioScheduledSourceNode).stop()
        }
        n.disconnect()
      } catch {
        /* noop */
      }
    })
    this.nodes = []
  }

  async play(sound: SoundId) {
    const ctx = this.ensureContext()
    if (ctx.state === 'suspended') await ctx.resume()
    this.clearNodes()
    this.current = sound
    this.build(sound)
    // fade in
    if (this.master) {
      const now = ctx.currentTime
      this.master.gain.cancelScheduledValues(now)
      this.master.gain.setValueAtTime(this.master.gain.value, now)
      this.master.gain.linearRampToValueAtTime(this.targetGain(), now + 1.2)
    }
  }

  fadeOutAndStop() {
    if (!this.ctx || !this.master) return
    const now = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setValueAtTime(this.master.gain.value, now)
    this.master.gain.linearRampToValueAtTime(0, now + 0.9)
    window.setTimeout(() => this.clearNodes(), 1000)
    this.current = null
  }

  isPlaying() {
    return this.current !== null
  }

  getCurrent() {
    return this.current
  }

  setVolume(v: number) {
    this.volume = Math.min(1, Math.max(0, v))
    if (this.master && this.ctx && this.current) {
      const now = this.ctx.currentTime
      this.master.gain.cancelScheduledValues(now)
      this.master.gain.linearRampToValueAtTime(this.targetGain(), now + 0.15)
    }
  }

  setMuted(m: boolean) {
    this.muted = m
    if (this.master && this.ctx && this.current) {
      const now = this.ctx.currentTime
      this.master.gain.cancelScheduledValues(now)
      this.master.gain.linearRampToValueAtTime(this.targetGain(), now + 0.15)
    }
  }

  private register(node: AudioNode) {
    this.nodes.push(node)
    return node
  }

  private build(sound: SoundId) {
    const ctx = this.ctx!
    const out = this.master!
    switch (sound) {
      case 'rain':
        this.buildRain(ctx, out)
        break
      case 'forest':
        this.buildForest(ctx, out)
        break
      case 'cafe':
        this.buildCafe(ctx, out)
        break
      case 'whiteNoise':
        this.buildWhiteNoise(ctx, out)
        break
      case 'lofi':
        this.buildLofi(ctx, out)
        break
      case 'ocean':
        this.buildOcean(ctx, out)
        break
      case 'fireplace':
        this.buildFireplace(ctx, out)
        break
      case 'night':
        this.buildNight(ctx, out)
        break
      case 'brownNoise':
        this.buildBrownNoise(ctx, out)
        break
      case 'thunder':
        this.buildThunder(ctx, out)
        break
    }
  }

  /** Brown noise = integrated white noise (deeper, warmer than white). */
  private brownNoiseSource(ctx: AudioContext) {
    const length = ctx.sampleRate * 3
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let last = 0
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1
      last = (last + 0.02 * white) / 1.02
      data[i] = last * 3.5
    }
    const src = ctx.createBufferSource()
    src.buffer = buffer
    src.loop = true
    src.start()
    return this.register(src) as AudioBufferSourceNode
  }

  private noiseSource(ctx: AudioContext) {
    const src = ctx.createBufferSource()
    src.buffer = makeNoiseBuffer(ctx)
    src.loop = true
    src.start()
    return this.register(src) as AudioBufferSourceNode
  }

  private buildWhiteNoise(ctx: AudioContext, out: GainNode) {
    const src = this.noiseSource(ctx)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 4200
    const g = ctx.createGain()
    g.gain.value = 0.5
    src.connect(lp)
    lp.connect(g)
    g.connect(out)
    this.register(lp)
    this.register(g)
  }

  private buildRain(ctx: AudioContext, out: GainNode) {
    const src = this.noiseSource(ctx)
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 1400
    bp.Q.value = 0.6
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 500
    const g = ctx.createGain()
    g.gain.value = 0.85
    src.connect(hp)
    hp.connect(bp)
    bp.connect(g)
    g.connect(out)
    this.register(bp)
    this.register(hp)
    this.register(g)

    // subtle intensity shimmer
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.15
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.1
    lfo.connect(lfoGain)
    lfoGain.connect(g.gain)
    lfo.start()
    this.register(lfo)
    this.register(lfoGain)
  }

  private buildForest(ctx: AudioContext, out: GainNode) {
    // wind bed
    const src = this.noiseSource(ctx)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 900
    const wind = ctx.createGain()
    wind.gain.value = 0.3
    src.connect(lp)
    lp.connect(wind)
    wind.connect(out)
    this.register(lp)
    this.register(wind)

    // random bird chirps
    const chirp = () => {
      if (!this.ctx) return
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      const base = 1800 + Math.random() * 1400
      const t = ctx.currentTime
      osc.frequency.setValueAtTime(base, t)
      osc.frequency.exponentialRampToValueAtTime(base * 1.4, t + 0.08)
      osc.frequency.exponentialRampToValueAtTime(base * 0.9, t + 0.16)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22)
      osc.connect(g)
      g.connect(out)
      osc.start(t)
      osc.stop(t + 0.3)
    }
    const timer = window.setInterval(() => {
      if (Math.random() > 0.35) chirp()
    }, 900)
    this.timers.push(timer)
  }

  private buildCafe(ctx: AudioContext, out: GainNode) {
    // brown-ish murmur
    const src = this.noiseSource(ctx)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 500
    const g = ctx.createGain()
    g.gain.value = 0.7
    src.connect(lp)
    lp.connect(g)
    g.connect(out)
    this.register(lp)
    this.register(g)

    // gentle swelling murmur
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.2
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.15
    lfo.connect(lfoGain)
    lfoGain.connect(g.gain)
    lfo.start()
    this.register(lfo)
    this.register(lfoGain)

    // occasional cup clink
    const clink = () => {
      if (!this.ctx) return
      const osc = ctx.createOscillator()
      osc.type = 'triangle'
      const t = ctx.currentTime
      osc.frequency.value = 2600 + Math.random() * 800
      const cg = ctx.createGain()
      cg.gain.setValueAtTime(0.06, t)
      cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.18)
      osc.connect(cg)
      cg.connect(out)
      osc.start(t)
      osc.stop(t + 0.2)
    }
    const timer = window.setInterval(() => {
      if (Math.random() > 0.7) clink()
    }, 2600)
    this.timers.push(timer)
  }

  private buildLofi(ctx: AudioContext, out: GainNode) {
    // vinyl crackle
    const src = this.noiseSource(ctx)
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 4000
    const crackle = ctx.createGain()
    crackle.gain.value = 0.05
    src.connect(hp)
    hp.connect(crackle)
    crackle.connect(out)
    this.register(hp)
    this.register(crackle)

    // warm chord pad (Am7-ish): A2, C4, E4, G4
    const freqs = [110, 261.63, 329.63, 392.0]
    const padGain = ctx.createGain()
    padGain.gain.value = 0.09
    const padLp = ctx.createBiquadFilter()
    padLp.type = 'lowpass'
    padLp.frequency.value = 1200
    padGain.connect(padLp)
    padLp.connect(out)
    this.register(padGain)
    this.register(padLp)

    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator()
      osc.type = i === 0 ? 'sine' : 'triangle'
      osc.frequency.value = f
      const detune = ctx.createOscillator()
      detune.frequency.value = 0.08 + i * 0.03
      const detuneGain = ctx.createGain()
      detuneGain.gain.value = 3
      detune.connect(detuneGain)
      detuneGain.connect(osc.detune)
      osc.connect(padGain)
      osc.start()
      detune.start()
      this.register(osc)
      this.register(detune)
      this.register(detuneGain)
    })
  }

  private buildBrownNoise(ctx: AudioContext, out: GainNode) {
    const src = this.brownNoiseSource(ctx)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 1600
    const g = ctx.createGain()
    g.gain.value = 0.85
    src.connect(lp)
    lp.connect(g)
    g.connect(out)
    this.register(lp)
    this.register(g)
  }

  private buildOcean(ctx: AudioContext, out: GainNode) {
    const src = this.noiseSource(ctx)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 900
    const g = ctx.createGain()
    g.gain.value = 0.2
    src.connect(lp)
    lp.connect(g)
    g.connect(out)
    this.register(lp)
    this.register(g)

    // slow swell that opens the filter and lifts the gain like rolling waves
    const lfo = ctx.createOscillator()
    lfo.type = 'sine'
    lfo.frequency.value = 0.09
    const gainSwell = ctx.createGain()
    gainSwell.gain.value = 0.5
    lfo.connect(gainSwell)
    gainSwell.connect(g.gain)
    const filterSwell = ctx.createGain()
    filterSwell.gain.value = 700
    lfo.connect(filterSwell)
    filterSwell.connect(lp.frequency)
    lfo.start()
    this.register(lfo)
    this.register(gainSwell)
    this.register(filterSwell)
  }

  private buildFireplace(ctx: AudioContext, out: GainNode) {
    // warm bed of crackling embers
    const src = this.brownNoiseSource(ctx)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 700
    const bed = ctx.createGain()
    bed.gain.value = 0.4
    src.connect(lp)
    lp.connect(bed)
    bed.connect(out)
    this.register(lp)
    this.register(bed)

    // random crackle pops
    const pop = () => {
      if (!this.ctx) return
      const t = ctx.currentTime
      const nsrc = ctx.createBufferSource()
      nsrc.buffer = makeNoiseBuffer(ctx, 0.2)
      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = 1500 + Math.random() * 2500
      bp.Q.value = 2
      const g = ctx.createGain()
      const amp = 0.12 + Math.random() * 0.16
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(amp, t + 0.005)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06 + Math.random() * 0.06)
      nsrc.connect(bp)
      bp.connect(g)
      g.connect(out)
      nsrc.start(t)
      nsrc.stop(t + 0.3)
    }
    const timer = window.setInterval(() => {
      const count = Math.random() > 0.6 ? 2 : 1
      for (let i = 0; i < count; i++) {
        if (Math.random() > 0.25) window.setTimeout(pop, Math.random() * 250)
      }
    }, 320)
    this.timers.push(timer)
  }

  private buildNight(ctx: AudioContext, out: GainNode) {
    // low airy bed
    const src = this.noiseSource(ctx)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 500
    const bed = ctx.createGain()
    bed.gain.value = 0.12
    src.connect(lp)
    lp.connect(bed)
    bed.connect(out)
    this.register(lp)
    this.register(bed)

    // pulsing cricket chirps around 4.5kHz
    const cricket = () => {
      if (!this.ctx) return
      const t = ctx.currentTime
      const base = 4200 + Math.random() * 600
      const osc = ctx.createOscillator()
      osc.type = 'square'
      osc.frequency.value = base
      const g = ctx.createGain()
      g.gain.value = 0
      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = base
      bp.Q.value = 8
      osc.connect(bp)
      bp.connect(g)
      g.connect(out)
      // rapid trill envelope
      const pulses = 10 + Math.floor(Math.random() * 8)
      for (let i = 0; i < pulses; i++) {
        const p = t + i * 0.03
        g.gain.setValueAtTime(0.05, p)
        g.gain.setValueAtTime(0.0001, p + 0.015)
      }
      osc.start(t)
      osc.stop(t + pulses * 0.03 + 0.05)
      this.register(bp)
    }
    const timer = window.setInterval(() => {
      if (Math.random() > 0.5) cricket()
    }, 700)
    this.timers.push(timer)
  }

  private buildThunder(ctx: AudioContext, out: GainNode) {
    // reuse the rain bed
    this.buildRain(ctx, out)

    // occasional low rumble
    const rumble = () => {
      if (!this.ctx) return
      const t = ctx.currentTime
      const nsrc = ctx.createBufferSource()
      nsrc.buffer = makeNoiseBuffer(ctx, 3)
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.setValueAtTime(400, t)
      lp.frequency.exponentialRampToValueAtTime(90, t + 2.4)
      const g = ctx.createGain()
      const amp = 0.4 + Math.random() * 0.3
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(amp, t + 0.25)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6)
      nsrc.connect(lp)
      lp.connect(g)
      g.connect(out)
      nsrc.start(t)
      nsrc.stop(t + 3)
    }
    const timer = window.setInterval(() => {
      if (Math.random() > 0.6) rumble()
    }, 9000)
    this.timers.push(timer)
    // one early rumble so it's obvious
    window.setTimeout(rumble, 1500)
  }

  dispose() {
    this.clearNodes()
    if (this.ctx) {
      this.ctx.close().catch(() => {})
      this.ctx = null
      this.master = null
    }
    this.current = null
  }
}

/** A soft, low tick — used for the optional per-second ticking clock. */
let tickCtx: AudioContext | null = null
export function playTick() {
  try {
    if (!tickCtx) {
      const Ctor: typeof AudioContext =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      tickCtx = new Ctor()
    }
    const ctx = tickCtx
    if (ctx.state === 'suspended') ctx.resume()
    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = 900
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.005)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05)
    osc.connect(g)
    g.connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.06)
  } catch {
    /* noop */
  }
}

/** Short, pleasant completion chime — synthesized, no asset required. */
export function playChime() {
  try {
    const Ctor: typeof AudioContext =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctor()
    const notes = [523.25, 659.25, 783.99] // C5 E5 G5
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      const start = ctx.currentTime + i * 0.14
      osc.type = 'sine'
      osc.frequency.value = f
      g.gain.setValueAtTime(0.0001, start)
      g.gain.exponentialRampToValueAtTime(0.22, start + 0.03)
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.9)
      osc.connect(g)
      g.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 1)
    })
    window.setTimeout(() => ctx.close().catch(() => {}), 1600)
  } catch {
    /* noop */
  }
}
