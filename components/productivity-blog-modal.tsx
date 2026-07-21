'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Sparkles, Clock, ArrowLeft, X, Tag } from 'lucide-react'

export interface Article {
  id: string
  title: string
  category: string
  readTime: string
  summary: string
  content: string
}

export const ARTICLES: Article[] = [
  {
    id: 'pomodoro-science',
    title: 'The Science of the 25-Minute Pomodoro Technique',
    category: 'Productivity Science',
    readTime: '4 min read',
    summary: 'Discover why working in 25-minute sprints followed by 5-minute rests prevents mental fatigue and maintains peak cognitive output.',
    content: `
### Why the Human Brain Thrives in Sprints

Developed by Francesco Cirillo in the late 1980s, the Pomodoro Technique leverages short, intense intervals of focus followed by immediate rest periods. 

Cognitive neuroscience demonstrates that human attention spans naturally decrease after 20 to 30 minutes of continuous strain. By enforcing a hard stop at 25 minutes, you prevent cognitive depletion and maintain a high level of neuroplastic responsiveness.

#### Key Benefits of 25-Minute Focus Sprints:
1. **Elimination of Intrusive Distractions:** Knowing you only have 25 minutes creates healthy urgency.
2. **Dopamine Reinforcement:** Completing a 25-minute sprint triggers a micro-release of dopamine, building momentum for subsequent sprints.
3. **Burnout Prevention:** Structured 5-minute short breaks allow prefrontal cortex restoration.
    `,
  },
  {
    id: 'beat-procrastination',
    title: 'How to Beat Procrastination: 5 Proven Cognitive Hacks',
    category: 'Focus & Habits',
    readTime: '5 min read',
    summary: 'Learn how to overcome executive dysfunction, break task resistance, and enter flow state effortlessly.',
    content: `
### Overcoming Executive Resistance

Procrastination is rarely a matter of poor time management; it is primarily an emotional regulation issue. When a task feels daunting, your amygdala interprets it as stress and triggers avoidance.

#### 5 Evidence-Based Strategies to Overcome Resistance:
- **The 2-Minute Rule:** Tell yourself you will only work on the task for 120 seconds. Once started, inertia carries you forward.
- **Distraction Parking:** Use tools like ashfocus.co Distraction Logger to write down intrusive thoughts instantly without acting on them.
- **Environment Signal:** Set a dedicated ambient soundscape (like 432Hz Solfeggio binaural beats) that acts as an auditory cue for focus.
- **Micro-Chunking:** Break large projects into single, actionable micro-tasks.
- **Reward Association:** Earn Coins and gamification rewards upon sprint completion.
    `,
  },
  {
    id: 'binaural-beats-guide',
    title: 'Understanding Binaural Beats (432Hz & 136.1Hz for Deep Focus)',
    category: 'Sound Therapy',
    readTime: '6 min read',
    summary: 'How auditory neural entrainment uses specific brainwave frequencies to induce calm concentration and theta flow.',
    content: `
### The Auditory Entrainment Phenomenon

Binaural beats occur when two slightly different tone frequencies are presented independently to each ear. The brain perceives a third internal frequency equal to the mathematical difference between the two tones.

#### Brainwave Bands and Their Effects:
- **Alpha Waves (8Hz - 13Hz):** Ideal for relaxed alertness, reading, and creative problem solving.
- **Theta Waves (4Hz - 8Hz):** Deep flow state, intuitive coding, and heavy logic processing.
- **136.1Hz Om Frequency:** Known as the Earth frequency, providing grounding acoustic resonance that calms anxiety.

ashfocus.co synthesizes real-time 136.1Hz Om base frequencies combined with 10Hz Alpha and 6Hz Theta waves for optimal mental performance.
    `,
  },
  {
    id: 'ultimate-study-setup',
    title: 'Designing the Ultimate Noise-Free Work & Study Setup',
    category: 'Environment Design',
    readTime: '4 min read',
    summary: 'A step-by-step guide to tuning your physical workspace and digital browser for zero interruption.',
    content: `
### Frictionless Focus Architecture

Your environment shapes your behavior. By removing visual clutter, auditory distractions, and browser friction, you automatically increase your daily deep work output.

#### Physical & Digital Setup Rules:
1. **Single-Tab Rule:** Keep only your current task tab open alongside your ashfocus.co timer.
2. **Zen Focus Mode:** Use the key shortcut 'Z' to hide extraneous UI elements and immerse yourself in dynamic 4K ambient environments.
3. **Background Lofi Audio:** Pair soft rain soundscapes with Lofi beats to mask erratic background noise.
    `,
  },
  {
    id: 'deep-work-vs-shallow',
    title: 'Deep Work vs Shallow Work: Double Your Daily Output',
    category: 'Time Management',
    readTime: '5 min read',
    summary: 'Master Cal Newport\'s Deep Work philosophy to produce high-value output in fewer working hours.',
    content: `
### High-Value Cognitive Output

Deep Work refers to professional activities performed in a state of distraction-free concentration that push your cognitive capabilities to their limit.

#### How to Structure Your Day for Deep Work:
- **Schedule 4 Daily Pomodoro Sprints:** 100 minutes of pure Deep Work accomplishes more than 8 hours of fragmented multitasking.
- **Track Your Output:** Use Proof of Work logs to record completed tasks after each session.
- **Protect Your Attention:** Turn off social media notifications during focus sprints.
    `,
  },
]

interface ProductivityBlogModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ProductivityBlogModal({ isOpen, onClose }: ProductivityBlogModalProps) {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative z-10 w-full max-w-3xl glass-card rounded-2xl border border-white/15 p-6 shadow-2xl overflow-hidden max-h-[88vh] flex flex-col text-left font-sans"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-sm text-zinc-100 uppercase tracking-wider">
                  Productivity & Focus Science Guides
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Display: Article Detail vs Article List */}
            {selectedArticle ? (
              <div className="flex-1 overflow-y-auto pr-2 space-y-4 font-sans">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:underline mb-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Guides
                </button>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                    <span className="bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded">
                      {selectedArticle.category}
                    </span>
                    <span>• {selectedArticle.readTime}</span>
                  </div>
                  <h2 className="text-lg font-extrabold text-zinc-100">{selectedArticle.title}</h2>
                </div>

                <div className="prose prose-invert prose-xs text-zinc-300 space-y-3 leading-relaxed border-t border-white/10 pt-4 font-sans">
                  {selectedArticle.content.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="whitespace-pre-line">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto pr-2 space-y-3">
                <p className="text-xs text-zinc-400 mb-2">
                  Explore evidence-based guides on cognitive performance, sound therapy, and time management.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ARTICLES.map((article) => (
                    <div
                      key={article.id}
                      onClick={() => setSelectedArticle(article)}
                      className="p-4 rounded-xl bg-zinc-900/80 border border-white/10 hover:border-amber-500/50 cursor-pointer transition-all hover:bg-zinc-900 shadow-md group"
                    >
                      <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-1.5">
                        <span className="bg-amber-500/15 text-amber-300 font-semibold px-2 py-0.5 rounded">
                          {article.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-zinc-500" /> {article.readTime}
                        </span>
                      </div>
                      <h4 className="font-bold text-xs text-zinc-100 group-hover:text-amber-400 transition-colors mb-1">
                        {article.title}
                      </h4>
                      <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                        {article.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
