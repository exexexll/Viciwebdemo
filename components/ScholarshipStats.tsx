'use client'

import { motion } from 'framer-motion'
import { 
  DollarSign, 
  FileCheck, 
  Clock, 
  TrendingUp,
  ArrowUpRight
} from 'lucide-react'

const stats = [
  {
    label: 'Available',
    value: '$2.4M',
    subtext: 'In matching scholarships',
    icon: DollarSign,
    color: 'from-mint-400 to-mint-600',
    trend: '+12%'
  },
  {
    label: 'Applications',
    value: '7',
    subtext: 'In progress',
    icon: FileCheck,
    color: 'from-ocean-400 to-ocean-600',
    trend: null
  },
  {
    label: 'Deadlines',
    value: '3',
    subtext: 'This week',
    icon: Clock,
    color: 'from-coral-400 to-coral-600',
    trend: null
  },
  {
    label: 'Match Rate',
    value: '89%',
    subtext: 'Profile strength',
    icon: TrendingUp,
    color: 'from-amber-400 to-amber-600',
    trend: '+5%'
  },
]

export default function ScholarshipStats() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + index * 0.1 }}
          className="glass rounded-2xl p-4 hover:bg-ocean-700/30 transition-all group cursor-pointer"
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
              <stat.icon size={20} className="text-white" />
            </div>
            {stat.trend && (
              <div className="flex items-center gap-1 text-mint-400 text-xs font-medium">
                <ArrowUpRight size={14} />
                {stat.trend}
              </div>
            )}
          </div>
          <p className="text-2xl font-bold font-display mb-1">{stat.value}</p>
          <p className="text-sm text-ocean-300">{stat.label}</p>
          <p className="text-xs text-ocean-400 mt-1">{stat.subtext}</p>
        </motion.div>
      ))}
    </div>
  )
}
