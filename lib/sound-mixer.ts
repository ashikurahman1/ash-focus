export type TrackId = 'rain' | 'lofi' | 'campfire' | 'typing' | 'cafe' | 'birds'

export interface TrackConfig {
  id: TrackId
  name: string
  icon: string
  description: string
  volume: number
  enabled: boolean
}

export const DEFAULT_TRACKS: TrackConfig[] = [
  { id: 'rain', name: 'Rain on Glass', icon: 'CloudRain', description: 'Gentle rainfall & water drops', volume: 0.5, enabled: true },
  { id: 'lofi', name: 'Lofi Synth Chords', icon: 'Music', description: 'Warm ambient synth pads & vinyl', volume: 0.4, enabled: true },
  { id: 'campfire', name: 'Campfire Crackle', icon: 'Flame', description: 'Wood crackling & warm embers', volume: 0.3, enabled: false },
  { id: 'typing', name: 'Mechanical Keyboard', icon: 'Keyboard', description: 'Rhythmic typing keystrokes', volume: 0.2, enabled: false },
  { id: 'cafe', name: 'Cozy Cafe', icon: 'Coffee', description: 'Soft cup clinks & low chatter', volume: 0.3, enabled: false },
  { id: 'birds', name: 'Forest Birds', icon: 'Trees', description: 'Calm morning birdsong & breeze', volume: 0.3, enabled: false },
]

class SoundMixerEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private trackGains: Map<TrackId, GainNode> = new Map()
  private trackNodes: Map<TrackId, AudioNode[]> = new Map()
  private trackTimers: Map<TrackId, number[]> = new Map()
  private isMasterPlaying = false
  private masterVolume = 0.8
  private muted = false

  public initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = this.muted ? 0 : this.masterVolume
      this.masterGain.connect(this.ctx.destination)
    }
    return this.ctx
  }

  public async resumeContext() {
    const ctx = this.initCtx()
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume()
      } catch {
        /* noop */
      }
    }
    return ctx
  }

  private createNoiseBuffer(seconds = 3): AudioBuffer {
    const ctx = this.initCtx()
    const length = ctx.sampleRate * seconds
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1
    }
    return buffer
  }

  public setMasterVolume(vol: number) {
    this.masterVolume = vol
    if (this.masterGain && this.ctx) {
      const target = this.muted ? 0 : vol
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.05)
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted
    this.setMasterVolume(this.masterVolume)
  }

  public getMuted() {
    return this.muted
  }

  public setTrackVolume(id: TrackId, volume: number, enabled: boolean) {
    this.resumeContext()
    const gainNode = this.trackGains.get(id)
    if (gainNode && this.ctx) {
      const target = enabled ? volume : 0
      gainNode.gain.setTargetAtTime(target, this.ctx.currentTime, 0.1)
    }
  }

  public async startAll(tracks: TrackConfig[]) {
    await this.resumeContext()
    this.stopAll()
    this.isMasterPlaying = true

    tracks.forEach((track) => {
      this.startTrack(track)
    })
  }

  public stopAll() {
    this.trackTimers.forEach((timers) => timers.forEach(t => clearInterval(t)))
    this.trackTimers.clear()

    this.trackNodes.forEach((nodes) => {
      nodes.forEach((n) => {
        try {
          if ('stop' in n && typeof (n as AudioScheduledSourceNode).stop === 'function') {
            ;(n as AudioScheduledSourceNode).stop()
          }
          n.disconnect()
        } catch {
          /* noop */
        }
      })
    })
    this.trackNodes.clear()
    this.trackGains.clear()
    this.isMasterPlaying = false
  }

  public isPlaying() {
    return this.isMasterPlaying
  }

  private startTrack(track: TrackConfig) {
    const ctx = this.initCtx()
    if (!this.masterGain) return

    const trackGain = ctx.createGain()
    trackGain.gain.value = track.enabled ? track.volume : 0
    trackGain.connect(this.masterGain)
    this.trackGains.set(track.id, trackGain)

    const nodes: AudioNode[] = []
    const timers: number[] = []

    switch (track.id) {
      case 'rain':
        this.buildRain(ctx, trackGain, nodes, timers)
        break
      case 'lofi':
        this.buildLofi(ctx, trackGain, nodes, timers)
        break
      case 'campfire':
        this.buildCampfire(ctx, trackGain, nodes, timers)
        break
      case 'typing':
        this.buildTyping(ctx, trackGain, nodes, timers)
        break
      case 'cafe':
        this.buildCafe(ctx, trackGain, nodes, timers)
        break
      case 'birds':
        this.buildBirds(ctx, trackGain, nodes, timers)
        break
    }

    this.trackNodes.set(track.id, nodes)
    this.trackTimers.set(track.id, timers)
  }

  private buildRain(ctx: AudioContext, dest: GainNode, nodes: AudioNode[], timers: number[]) {
    const noise = ctx.createBufferSource()
    noise.buffer = this.createNoiseBuffer(4)
    noise.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1100

    const filter2 = ctx.createBiquadFilter()
    filter2.type = 'highpass'
    filter2.frequency.value = 250

    noise.connect(filter)
    filter.connect(filter2)
    filter2.connect(dest)
    noise.start()
    nodes.push(noise, filter, filter2)

    // Random raindrops
    const dropTimer = window.setInterval(() => {
      if (ctx.state === 'closed') return
      if (Math.random() > 0.4) {
        try {
          const osc = ctx.createOscillator()
          const dropGain = ctx.createGain()
          osc.frequency.setValueAtTime(800 + Math.random() * 1200, ctx.currentTime)
          osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.05)
          dropGain.gain.setValueAtTime(0.04 * Math.random(), ctx.currentTime)
          dropGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
          osc.connect(dropGain)
          dropGain.connect(dest)
          osc.start()
          osc.stop(ctx.currentTime + 0.06)
        } catch {
          /* noop */
        }
      }
    }, 120)
    timers.push(dropTimer)
  }

  private buildLofi(ctx: AudioContext, dest: GainNode, nodes: AudioNode[], timers: number[]) {
    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 349.23], // G7
    ]
    let index = 0

    const playChord = () => {
      if (ctx.state === 'closed') return
      const now = ctx.currentTime
      const currentChord = chords[index % chords.length]
      index++

      currentChord.forEach((freq) => {
        try {
          const osc = ctx.createOscillator()
          const g = ctx.createGain()
          const f = ctx.createBiquadFilter()

          osc.type = 'sine'
          osc.frequency.value = freq

          f.type = 'lowpass'
          f.frequency.value = 600

          g.gain.setValueAtTime(0, now)
          g.gain.linearRampToValueAtTime(0.06, now + 1.2)
          g.gain.linearRampToValueAtTime(0, now + 3.8)

          osc.connect(f)
          f.connect(g)
          g.connect(dest)
          osc.start(now)
          osc.stop(now + 4.0)
        } catch {
          /* noop */
        }
      })
    }

    playChord()
    const timer = window.setInterval(playChord, 3800)
    timers.push(timer)
  }

  private buildCampfire(ctx: AudioContext, dest: GainNode, nodes: AudioNode[], timers: number[]) {
    const noise = ctx.createBufferSource()
    noise.buffer = this.createNoiseBuffer(3)
    noise.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 400
    filter.Q.value = 1.5

    const rumbleGain = ctx.createGain()
    rumbleGain.gain.value = 0.3

    noise.connect(filter)
    filter.connect(rumbleGain)
    rumbleGain.connect(dest)
    noise.start()
    nodes.push(noise, filter, rumbleGain)

    // Crackles
    const crackleTimer = window.setInterval(() => {
      if (ctx.state === 'closed') return
      if (Math.random() > 0.3) {
        try {
          const crackle = ctx.createBufferSource()
          crackle.buffer = this.createNoiseBuffer(0.04)
          const g = ctx.createGain()
          g.gain.setValueAtTime(0.2 * Math.random(), ctx.currentTime)
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03)
          crackle.connect(g)
          g.connect(dest)
          crackle.start()
        } catch {
          /* noop */
        }
      }
    }, 90)
    timers.push(crackleTimer)
  }

  private buildTyping(ctx: AudioContext, dest: GainNode, nodes: AudioNode[], timers: number[]) {
    const clickTimer = window.setInterval(() => {
      if (ctx.state === 'closed') return
      if (Math.random() > 0.45) {
        try {
          const osc = ctx.createOscillator()
          const g = ctx.createGain()
          const f = ctx.createBiquadFilter()

          const baseFreq = 2200 + Math.random() * 800
          osc.type = 'triangle'
          osc.frequency.setValueAtTime(baseFreq, ctx.currentTime)
          osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.02)

          f.type = 'highpass'
          f.frequency.value = 1200

          g.gain.setValueAtTime(0.12, ctx.currentTime)
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.025)

          osc.connect(f)
          f.connect(g)
          g.connect(dest)
          osc.start()
          osc.stop(ctx.currentTime + 0.03)
        } catch {
          /* noop */
        }
      }
    }, 140)
    timers.push(clickTimer)
  }

  private buildCafe(ctx: AudioContext, dest: GainNode, nodes: AudioNode[], timers: number[]) {
    const noise = ctx.createBufferSource()
    noise.buffer = this.createNoiseBuffer(5)
    noise.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 650
    filter.Q.value = 2.0

    const cafeGain = ctx.createGain()
    cafeGain.gain.value = 0.25

    noise.connect(filter)
    filter.connect(cafeGain)
    cafeGain.connect(dest)
    noise.start()
    nodes.push(noise, filter, cafeGain)

    // Cup clinks
    const clinkTimer = window.setInterval(() => {
      if (ctx.state === 'closed') return
      if (Math.random() > 0.75) {
        try {
          const osc = ctx.createOscillator()
          const g = ctx.createGain()
          osc.type = 'sine'
          osc.frequency.setValueAtTime(2800 + Math.random() * 900, ctx.currentTime)
          g.gain.setValueAtTime(0.05, ctx.currentTime)
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
          osc.connect(g)
          g.connect(dest)
          osc.start()
          osc.stop(ctx.currentTime + 0.16)
        } catch {
          /* noop */
        }
      }
    }, 1500)
    timers.push(clinkTimer)
  }

  private buildBirds(ctx: AudioContext, dest: GainNode, nodes: AudioNode[], timers: number[]) {
    const birdTimer = window.setInterval(() => {
      if (ctx.state === 'closed') return
      if (Math.random() > 0.6) {
        try {
          const now = ctx.currentTime
          const chirpCount = 2 + Math.floor(Math.random() * 3)
          const startFreq = 2000 + Math.random() * 1200

          for (let i = 0; i < chirpCount; i++) {
            const osc = ctx.createOscillator()
            const g = ctx.createGain()
            const startTime = now + i * 0.08

            osc.type = 'sine'
            osc.frequency.setValueAtTime(startFreq + (i % 2 === 0 ? 300 : -200), startTime)
            osc.frequency.exponentialRampToValueAtTime(startFreq + 500, startTime + 0.06)

            g.gain.setValueAtTime(0.06, startTime)
            g.gain.exponentialRampToValueAtTime(0.001, startTime + 0.06)

            osc.connect(g)
            g.connect(dest)
            osc.start(startTime)
            osc.stop(startTime + 0.07)
          }
        } catch {
          /* noop */
        }
      }
    }, 2200)
    timers.push(birdTimer)
  }
}

export const soundMixer = new SoundMixerEngine()
