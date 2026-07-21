'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Puzzle, Code2, ShieldAlert, Smartphone, Download, Check, X, Sparkles, Terminal, Copy, ExternalLink, HelpCircle, Play, Globe } from 'lucide-react'

interface IntegrationsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function IntegrationsModal({ isOpen, onClose }: IntegrationsModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'chrome-guide' | 'vscode-guide'>('vscode-guide')
  const [copied, setCopied] = useState(false)
  const [downloaded, setDownloaded] = useState<string | null>(null)
  const [urlCopied, setUrlCopied] = useState(false)

  const chromeExtensionCode = `{
  "manifest_version": 3,
  "name": "ashfocus.co Site Blocker",
  "version": "1.0.0",
  "description": "Block distracting websites during ashfocus.co Pomodoro sessions",
  "permissions": ["declarativeNetRequest", "storage", "tabs"],
  "host_permissions": ["<all_urls>"]
}`

  const handleCopyCode = () => {
    navigator.clipboard.writeText(chromeExtensionCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)
  }

  const handleDownloadChromeZip = () => {
    const blob = new Blob([chromeExtensionCode], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'manifest.json'
    a.click()
    URL.revokeObjectURL(url)
    setDownloaded('chrome')
    setTimeout(() => setDownloaded(null), 3000)
  }

  const handleLaunchVSCodeSimpleBrowser = () => {
    const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://ashfocus.co'
    navigator.clipboard.writeText(currentUrl)
    setUrlCopied(true)
    // Launch VS Code
    window.location.href = 'vscode://'
    setTimeout(() => setUrlCopied(false), 4000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 w-full max-w-lg glass-card rounded-2xl border border-white/15 p-6 shadow-2xl overflow-hidden font-sans text-left"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Puzzle className="w-5 h-5 text-cyan-400" />
                <h3 className="font-semibold text-sm text-zinc-100">Extensions & Integrations Hub</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Launcher Banner */}
            <div className="mb-4 p-3.5 rounded-xl bg-gradient-to-r from-purple-950/70 to-indigo-950/70 border border-purple-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-inner">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-zinc-100">Open AshFocus Inside VS Code Panel</h4>
                  <p className="text-[10px] text-zinc-400">Run timer inside VS Code editor panel</p>
                </div>
              </div>
              <button
                onClick={handleLaunchVSCodeSimpleBrowser}
                className="w-full sm:w-auto px-3.5 py-2 rounded-lg bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-lg active:scale-95 flex-shrink-0"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{urlCopied ? 'URL Copied! Opening VS Code...' : 'Open in VS Code'}</span>
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setActiveTab('vscode-guide')}
                className={`py-1.5 px-3 rounded-xl text-xs font-semibold transition-all border ${activeTab === 'vscode-guide'
                    ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                    : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                  }`}
              >
                VS Code How-To
              </button>
              <button
                onClick={() => setActiveTab('chrome-guide')}
                className={`py-1.5 px-3 rounded-xl text-xs font-semibold transition-all border ${activeTab === 'chrome-guide'
                    ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                    : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                  }`}
              >
                Chrome How-To
              </button>
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-1.5 px-3 rounded-xl text-xs font-semibold transition-all border ${activeTab === 'overview'
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                    : 'bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white'
                  }`}
              >
                All Extensions
              </button>
            </div>

            {/* TAB: VS CODE INSTALLATION GUIDE */}
            {activeTab === 'vscode-guide' && (
              <div className="space-y-3 text-xs text-zinc-300 max-h-[340px] overflow-y-auto pr-1">
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-200">
                  <h4 className="font-bold text-xs mb-1 flex items-center gap-1">
                    <Code2 className="w-4 h-4" /> 如何在 VS Code 内部运行 AshFocus (How to Run inside VS Code)
                  </h4>
                  VS Code সিকিউরিটি পলিসির কারণে ব্রাউজার থেকে সরাসরি পেজ লোড না হলে নিচের ২ সেকেণ্ডের সহজ উপায়টি ফলো করুন:
                </div>

                <div className="space-y-2 p-3 rounded-xl bg-zinc-900 border border-white/10 font-sans">
                  <div className="flex items-center gap-2">
                    <span className="flex w-5 h-5 items-center justify-center rounded-full bg-purple-500 text-white font-bold text-[10px]">1</span>
                    <p className="text-xs text-zinc-200">
                      উপরের <b>"Open in VS Code"</b> বাটনে ক্লিক করুন (URL অটোমেটিক কপি হয়ে যাবে)।
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex w-5 h-5 items-center justify-center rounded-full bg-purple-500 text-white font-bold text-[10px]">2</span>
                    <p className="text-xs text-zinc-200">
                      VS Code-এ গিয়ে কিবোর্ডে চাপুন: <kbd className="bg-black/80 border border-white/20 px-1.5 py-0.5 rounded text-amber-300 font-mono text-[11px]">Ctrl + Shift + P</kbd>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex w-5 h-5 items-center justify-center rounded-full bg-purple-500 text-white font-bold text-[10px]">3</span>
                    <p className="text-xs text-zinc-200">
                      টাইপ করুন <code className="text-cyan-300 font-bold bg-black/60 px-1 py-0.5 rounded">Simple Browser: Show</code> এবং Enter চেপে Paste করে দিন!
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <button
                    onClick={handleLaunchVSCodeSimpleBrowser}
                    className="w-full py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <Globe className="w-4 h-4" />
                    <span>{urlCopied ? 'URL Copied! Opening VS Code...' : '1-Click Launch VS Code'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB: CHROME INSTALLATION GUIDE */}
            {activeTab === 'chrome-guide' && (
              <div className="space-y-3 text-xs text-zinc-300 max-h-[340px] overflow-y-auto pr-1">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-200">
                  <h4 className="font-bold text-xs mb-1 flex items-center gap-1">
                    <ShieldAlert className="w-4 h-4" /> Chrome Security Note
                  </h4>
                  Google Chrome security requires custom extensions to be loaded via <b>Developer Mode</b>.
                </div>

                <ol className="list-decimal list-inside space-y-2 text-zinc-300 pl-1 font-medium leading-relaxed">
                  <li>Download <b>manifest.json</b> using the button below.</li>
                  <li>Create a new folder named <code className="bg-black/60 px-1 py-0.5 rounded text-amber-300 font-mono">ashfocus.coExtension</code> on your computer and place <code className="bg-black/60 px-1 py-0.5 rounded text-amber-300 font-mono">manifest.json</code> inside it.</li>
                  <li>Open Google Chrome and navigate to <code className="bg-black/60 px-1.5 py-0.5 rounded text-cyan-300 font-mono">chrome://extensions</code>.</li>
                  <li>Enable <b>Developer mode</b> toggle switch in the top right corner.</li>
                  <li>Click <b>Load unpacked</b> button and select the <code className="bg-black/60 px-1 py-0.5 rounded text-amber-300 font-mono">ashfocus.coExtension</code> folder!</li>
                </ol>

                <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                  <button
                    onClick={handleDownloadChromeZip}
                    className="flex-1 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{downloaded === 'chrome' ? 'Downloaded manifest.json ✓' : 'Download manifest.json'}</span>
                  </button>

                  <button
                    onClick={handleCopyCode}
                    className="py-2 px-3 rounded-xl bg-zinc-900 border border-white/10 hover:bg-white/10 text-zinc-200 font-semibold text-xs transition-colors flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5 text-amber-400" />
                    <span>{copied ? 'Copied Code ✓' : 'Copy Manifest'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {/* Chrome Card */}
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/10 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-white">ashfocus.co Chrome Site Blocker</h4>
                      <p className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">
                        Blocks YouTube, Facebook, Twitter, and Reddit during timer sessions.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('chrome-guide')}
                    className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs transition-colors flex items-center gap-1.5 flex-shrink-0"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>How to Install</span>
                  </button>
                </div>

                {/* VS Code Card */}
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/10 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-white">VS Code Embedded AshFocus Tab</h4>
                      <p className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">
                        Opens AshFocus directly inside VS Code's internal browser tab panel.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('vscode-guide')}
                    className="px-3 py-1.5 rounded-lg bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs transition-colors flex items-center gap-1.5 flex-shrink-0"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>View Guide</span>
                  </button>
                </div>

                {/* Mobile PWA Card */}
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/10 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-white">Desktop & Mobile PWA App</h4>
                      <p className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">
                        Install as standalone desktop app from Chrome URL bar or Mobile home screen.
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold text-[10px] border border-emerald-500/40">
                    PWA Active ✓
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
