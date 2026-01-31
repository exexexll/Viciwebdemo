'use client'

import { motion } from 'framer-motion'
import { 
  Home,
  Search,
  FileText,
  Send,
  Users,
  Briefcase,
  BarChart3,
  Settings,
  HelpCircle,
  Sparkles
} from 'lucide-react'

const menuItems = [
  { icon: Home, label: 'Home', active: true },
  { icon: Search, label: 'Find Scholarships', badge: '147' },
  { icon: FileText, label: 'My Applications', badge: '3' },
  { icon: Send, label: 'Submissions' },
  { icon: Users, label: 'Community', badge: 'New' },
  { icon: Briefcase, label: 'Career Match' },
  { icon: BarChart3, label: 'Progress' },
]

const bottomItems = [
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help' },
]

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="fixed left-0 top-16 bottom-0 w-64 glass border-r border-ocean-600/30 flex flex-col z-20"
    >
      {/* AI Assistant Quick Access */}
      <div className="p-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full p-4 rounded-2xl bg-gradient-to-br from-ocean-500/50 to-mint-500/30 border border-ocean-400/30 hover:border-ocean-400/50 transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-coral-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sparkles size={20} className="text-white" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">AI Assistant</p>
              <p className="text-xs text-ocean-300">Ask anything</p>
            </div>
          </div>
        </motion.button>
      </div>

      {/* Main Menu */}
      <nav className="flex-1 px-3 py-2">
        <p className="text-xs font-medium text-ocean-400 uppercase tracking-wider px-3 mb-3">Menu</p>
        <ul className="space-y-1">
          {menuItems.map((item, index) => (
            <motion.li
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <button
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all group ${
                  item.active
                    ? 'bg-ocean-500/30 text-white'
                    : 'text-ocean-200 hover:bg-ocean-600/30 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon 
                    size={20} 
                    className={item.active ? 'text-ocean-300' : 'text-ocean-400 group-hover:text-ocean-300'} 
                  />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    item.badge === 'New'
                      ? 'bg-mint-500/20 text-mint-400'
                      : 'bg-ocean-600/50 text-ocean-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            </motion.li>
          ))}
        </ul>
      </nav>

      {/* Bottom Menu */}
      <div className="px-3 py-4 border-t border-ocean-600/30">
        <ul className="space-y-1">
          {bottomItems.map((item) => (
            <li key={item.label}>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-ocean-300 hover:bg-ocean-600/30 hover:text-white transition-all">
                <item.icon size={20} />
                <span className="text-sm">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Upgrade Card */}
      <div className="p-4">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-coral-500/20 to-amber-500/20 border border-coral-500/30">
          <p className="font-semibold text-sm mb-1">Upgrade to Pro</p>
          <p className="text-xs text-ocean-300 mb-3">
            Unlimited AI assistance & priority matching
          </p>
          <button className="w-full py-2 rounded-xl bg-gradient-to-r from-coral-500 to-amber-500 text-sm font-medium hover:opacity-90 transition-opacity">
            Upgrade Now
          </button>
        </div>
      </div>
    </motion.aside>
  )
}
