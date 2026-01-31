'use client'

import { motion } from 'framer-motion'
import { 
  Search, 
  Bell, 
  Settings, 
  User,
  GraduationCap,
  ChevronDown
} from 'lucide-react'

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-30 glass border-b border-ocean-600/30"
    >
      <div className="max-w-[1800px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <motion.div 
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ocean-400 via-mint-500 to-coral-400 flex items-center justify-center shadow-lg shadow-ocean-500/30">
            <GraduationCap size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold gradient-text">Vici</h1>
            <p className="text-[10px] text-ocean-400 -mt-1 tracking-wider uppercase">Scholarship AI</p>
          </div>
        </motion.div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-8">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ocean-400" />
            <input
              type="text"
              placeholder="Search scholarships, applications, or ask AI..."
              className="w-full bg-ocean-800/50 rounded-xl pl-12 pr-4 py-2.5 text-sm placeholder-ocean-400 focus:outline-none focus:ring-2 focus:ring-ocean-500/50 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <kbd className="px-2 py-0.5 text-xs bg-ocean-700/50 rounded text-ocean-400">⌘</kbd>
              <kbd className="px-2 py-0.5 text-xs bg-ocean-700/50 rounded text-ocean-400">K</kbd>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <button className="relative w-10 h-10 rounded-xl hover:bg-ocean-600/50 flex items-center justify-center transition-colors">
            <Bell size={20} className="text-ocean-200" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-coral-500 rounded-full" />
          </button>

          {/* Settings */}
          <button className="w-10 h-10 rounded-xl hover:bg-ocean-600/50 flex items-center justify-center transition-colors">
            <Settings size={20} className="text-ocean-200" />
          </button>

          {/* Divider */}
          <div className="w-px h-8 bg-ocean-600/50 mx-2" />

          {/* User Menu */}
          <button className="flex items-center gap-3 pl-3 pr-2 py-1.5 rounded-xl hover:bg-ocean-600/50 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-coral-400 to-amber-400 flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <span className="text-sm font-medium">Alex</span>
            <ChevronDown size={16} className="text-ocean-400" />
          </button>
        </div>
      </div>
    </motion.header>
  )
}
