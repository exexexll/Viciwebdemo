'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import MediaCapture from '@/components/MediaCapture'
import AIChatbox from '@/components/AIChatbox'
import { GraduationCap, Sparkles, User, Bell, ChevronDown } from 'lucide-react'

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <main className="min-h-screen">
      {/* Simple Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-30 glass border-b border-warm-200"
      >
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.02 }}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-warm-400 to-warm-600 flex items-center justify-center shadow-lg shadow-warm-500/30">
              <GraduationCap size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold gradient-text">Vici</h1>
              <p className="text-[10px] text-neutral-500 -mt-1 tracking-wider uppercase">Scholarship AI</p>
            </div>
          </motion.div>

          {/* Center tagline */}
          <div className="hidden md:flex items-center gap-2 text-neutral-500">
            <Sparkles size={16} className="text-warm-500" />
            <span className="text-sm">Tell your story once, apply everywhere</span>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <button className="relative w-10 h-10 rounded-xl hover:bg-warm-100 flex items-center justify-center transition-colors">
              <Bell size={20} className="text-neutral-600" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <button className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl hover:bg-warm-100 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-warm-400 to-warm-600 flex items-center justify-center">
                <User size={16} className="text-white" />
              </div>
              <span className="text-sm font-medium text-neutral-700">Alex</span>
              <ChevronDown size={16} className="text-neutral-400" />
            </button>
          </div>
        </div>
      </motion.header>
      
      {/* Main Content Area */}
      <div 
        className={`pt-16 min-h-screen transition-all duration-300 ${
          isChatOpen ? 'mr-[420px]' : 'mr-0'
        }`}
      >
        <div className="max-w-5xl mx-auto p-8">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-display font-bold text-neutral-800 mb-3"
            >
              Share Your <span className="gradient-text">Story</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-neutral-500 text-lg max-w-xl mx-auto"
            >
              Record yourself or upload documents. Our AI will help you apply to multiple scholarships with your unique story.
            </motion.p>
          </motion.div>

          {/* Main Camera/Upload Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-3xl p-6 mb-6"
          >
            <div className="h-[520px]">
              <MediaCapture />
            </div>
          </motion.div>

          {/* Bottom hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <p className="text-neutral-400 text-sm flex items-center justify-center gap-2">
              <Sparkles size={14} className="text-warm-500" />
              Use the AI chat to find scholarships, review essays, or answer questions
              <span className="text-warm-500 cursor-pointer hover:underline" onClick={() => setIsChatOpen(true)}>
                Open Chat →
              </span>
            </p>
          </motion.div>
        </div>
      </div>

      {/* AI Chatbox */}
      <AIChatbox isOpen={isChatOpen} onToggle={() => setIsChatOpen(!isChatOpen)} />
    </main>
  )
}
