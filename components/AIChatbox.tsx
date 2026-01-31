'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Sparkles,
  User,
  Bot,
  Search,
  FileText,
  HelpCircle,
  Check,
  X,
  FolderOpen,
  File,
  MessageSquare,
  ExternalLink,
  ArrowLeft,
  Filter,
  Download,
  Eye,
  ClipboardList
} from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  type?: 'text' | 'scholarships' | 'assets' | 'question'
  data?: ScholarshipData[] | AssetData[] | QuestionData
}

interface ScholarshipData {
  id: string
  name: string
  amount: string
  deadline: string
  description: string
  requirements: string[]
  url: string
  checked: boolean
  expanded: boolean
}

interface AssetData {
  id: string
  name: string
  type: 'essay' | 'transcript' | 'resume' | 'letter'
  lastModified: string
  selected: boolean
}

interface AssetItem {
  id: string
  name: string
  type: 'prefill' | 'essay' | 'transcript' | 'resume' | 'letter' | 'video' | 'other'
  createdAt: string
  scholarshipName?: string
  status?: 'complete' | 'partial' | 'pending'
}

interface QuestionData {
  question: string
  category: string
  progress: number
  total: number
}

interface AIChatboxProps {
  isOpen: boolean
  onToggle: () => void
}

const MOCK_SCHOLARSHIPS: ScholarshipData[] = [
  {
    id: '1',
    name: 'Gates Millennium Scholarship',
    amount: '$50,000',
    deadline: 'Feb 15, 2026',
    description: 'Full ride scholarship for outstanding minority students with significant financial need.',
    requirements: ['3.3+ GPA', 'US Citizen', 'Demonstrated leadership', 'Community service'],
    url: 'https://gmsp.org',
    checked: false,
    expanded: false
  },
  {
    id: '2',
    name: 'Coca-Cola Scholars Program',
    amount: '$20,000',
    deadline: 'Mar 1, 2026',
    description: 'Achievement-based scholarship for high school seniors recognizing leadership and service.',
    requirements: ['3.0+ GPA', 'US Citizen', 'Current senior', 'Community involvement'],
    url: 'https://www.coca-colascholarsfoundation.org',
    checked: false,
    expanded: false
  },
  {
    id: '3',
    name: 'Dell Scholars Program',
    amount: '$20,000',
    deadline: 'Jan 31, 2026',
    description: 'For students who have overcome significant obstacles to pursue their education.',
    requirements: ['2.4+ GPA', 'Financial need', 'Enrolled in approved program', 'US Citizen'],
    url: 'https://www.dellscholars.org',
    checked: false,
    expanded: false
  },
  {
    id: '4',
    name: 'Jack Kent Cooke Foundation',
    amount: '$55,000',
    deadline: 'Apr 1, 2026',
    description: 'Supports high-achieving students with financial need transferring from community college.',
    requirements: ['3.5+ GPA', 'Financial need', 'Community college student', 'Plans to transfer'],
    url: 'https://www.jkcf.org',
    checked: false,
    expanded: false
  },
]

const MOCK_ASSETS: AssetData[] = [
  { id: '1', name: 'Personal Statement - Why Engineering.docx', type: 'essay', lastModified: '2 days ago', selected: false },
  { id: '2', name: 'Community Service Essay.docx', type: 'essay', lastModified: '1 week ago', selected: false },
  { id: '3', name: 'Academic Transcript 2025.pdf', type: 'transcript', lastModified: '3 days ago', selected: false },
  { id: '4', name: 'Resume - Alex Morgan.pdf', type: 'resume', lastModified: '5 days ago', selected: false },
  { id: '5', name: 'Letter of Rec - Prof. Smith.pdf', type: 'letter', lastModified: '1 week ago', selected: false },
]

const QUESTIONS_POOL = [
  { question: "What's your most significant leadership experience?", category: "Leadership" },
  { question: "Describe a challenge you've overcome and what you learned.", category: "Personal Growth" },
  { question: "What community service activities are you most passionate about?", category: "Community" },
  { question: "What are your career goals and how will this scholarship help?", category: "Goals" },
  { question: "Tell us about a person who has significantly influenced your life.", category: "Influences" },
  { question: "What unique perspective or experience do you bring?", category: "Diversity" },
  { question: "Describe your financial situation and need for this scholarship.", category: "Financial" },
  { question: "What extracurricular activities are you involved in?", category: "Activities" },
]

const ALL_ASSETS: AssetItem[] = [
  // Prefilled questionnaires
  { id: 'pf1', name: 'Gates Millennium - Pre-filled Application', type: 'prefill', createdAt: 'Today', scholarshipName: 'Gates Millennium Scholarship', status: 'complete' },
  { id: 'pf2', name: 'Coca-Cola Scholars - Pre-filled Application', type: 'prefill', createdAt: 'Today', scholarshipName: 'Coca-Cola Scholars Program', status: 'partial' },
  { id: 'pf3', name: 'Dell Scholars - Pre-filled Application', type: 'prefill', createdAt: 'Yesterday', scholarshipName: 'Dell Scholars Program', status: 'complete' },
  { id: 'pf4', name: 'Jack Kent Cooke - Pre-filled Application', type: 'prefill', createdAt: '2 days ago', scholarshipName: 'Jack Kent Cooke Foundation', status: 'pending' },
  // Essays
  { id: 'e1', name: 'Personal Statement - Why Engineering.docx', type: 'essay', createdAt: '2 days ago' },
  { id: 'e2', name: 'Community Service Essay.docx', type: 'essay', createdAt: '1 week ago' },
  { id: 'e3', name: 'Leadership Experience Essay.docx', type: 'essay', createdAt: '3 days ago' },
  // Transcripts & Documents
  { id: 't1', name: 'Academic Transcript 2025.pdf', type: 'transcript', createdAt: '3 days ago' },
  { id: 'r1', name: 'Resume - Alex Morgan.pdf', type: 'resume', createdAt: '5 days ago' },
  { id: 'l1', name: 'Letter of Rec - Prof. Smith.pdf', type: 'letter', createdAt: '1 week ago' },
  { id: 'l2', name: 'Letter of Rec - Coach Johnson.pdf', type: 'letter', createdAt: '1 week ago' },
  // Videos
  { id: 'v1', name: 'Personal Story Recording.mp4', type: 'video', createdAt: 'Today' },
  { id: 'v2', name: 'Leadership Experience Video.mp4', type: 'video', createdAt: '3 days ago' },
]

export default function AIChatbox({ isOpen, onToggle }: AIChatboxProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! 👋 I'm your scholarship assistant. I can help you find scholarships, review your essays, or gather information to strengthen your applications. What would you like to do?",
      timestamp: new Date(),
      type: 'text'
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [scholarships, setScholarships] = useState<ScholarshipData[]>([])
  const [assets, setAssets] = useState<AssetData[]>([])
  const [currentQuestion, setCurrentQuestion] = useState<QuestionData | null>(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [showAssetsPage, setShowAssetsPage] = useState(false)
  const [assetsFilter, setAssetsFilter] = useState<'all' | 'prefill'>('all')
  
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
    }
  }, [isOpen])

  const handleFindScholarships = () => {
    setIsTyping(true)
    
    setTimeout(() => {
      setScholarships(MOCK_SCHOLARSHIPS)
      const aiMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: "I found these scholarships that match your profile! Click on any scholarship to see details and check the ones you want to apply to.",
        timestamp: new Date(),
        type: 'scholarships',
        data: MOCK_SCHOLARSHIPS
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1200)
  }

  const handleReviewEssays = () => {
    setIsTyping(true)
    
    setTimeout(() => {
      setAssets(MOCK_ASSETS)
      const aiMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: "Here are your recent documents. Select the ones you'd like me to review, and I'll create a pre-filled questionnaire folder for each.",
        timestamp: new Date(),
        type: 'assets',
        data: MOCK_ASSETS
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleNewQuestions = () => {
    setIsTyping(true)
    setQuestionIndex(0)
    
    setTimeout(() => {
      const questionData: QuestionData = {
        question: QUESTIONS_POOL[0].question,
        category: QUESTIONS_POOL[0].category,
        progress: 1,
        total: QUESTIONS_POOL.length
      }
      setCurrentQuestion(questionData)
      const aiMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: "Let's gather some information to help you apply to more scholarships. Answer these questions one at a time - your responses will be saved for future applications.",
        timestamp: new Date(),
        type: 'question',
        data: questionData
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 800)
  }

  const handleScholarshipToggle = (id: string) => {
    setScholarships(prev => prev.map(s => 
      s.id === id ? { ...s, expanded: !s.expanded } : s
    ))
  }

  const handleScholarshipCheck = (id: string) => {
    setScholarships(prev => prev.map(s => 
      s.id === id ? { ...s, checked: !s.checked } : s
    ))
  }

  const handleAssetSelect = (id: string) => {
    setAssets(prev => prev.map(a => 
      a.id === id ? { ...a, selected: !a.selected } : a
    ))
  }

  const handleStartReview = () => {
    const selectedAssets = assets.filter(a => a.selected)
    if (selectedAssets.length === 0) return

    setIsTyping(true)
    setTimeout(() => {
      const aiMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: `✅ Created folder "AI Review - ${new Date().toLocaleDateString()}" with questionnaires for ${selectedAssets.length} document(s). Which document would you like to discuss first?`,
        timestamp: new Date(),
        type: 'text'
      }
      setMessages(prev => [...prev, aiMessage])
      setAssets(prev => prev.map(a => ({ ...a, selected: false })))
      setIsTyping(false)
    }, 1500)
  }

  const handleAnswerQuestion = () => {
    if (!inputValue.trim() || !currentQuestion) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      const nextIndex = questionIndex + 1
      if (nextIndex < QUESTIONS_POOL.length) {
        setQuestionIndex(nextIndex)
        const questionData: QuestionData = {
          question: QUESTIONS_POOL[nextIndex].question,
          category: QUESTIONS_POOL[nextIndex].category,
          progress: nextIndex + 1,
          total: QUESTIONS_POOL.length
        }
        setCurrentQuestion(questionData)
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "Great answer! ✨ Saved. Here's the next question:",
          timestamp: new Date(),
          type: 'question',
          data: questionData
        }
        setMessages(prev => [...prev, aiMessage])
      } else {
        setCurrentQuestion(null)
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "🎉 Amazing! You've completed all questions. I've saved your responses and found 3 additional scholarships you now qualify for. Would you like to see them?",
          timestamp: new Date(),
          type: 'text'
        }
        setMessages(prev => [...prev, aiMessage])
      }
      setIsTyping(false)
    }, 1000)
  }

  const handleSend = async () => {
    if (!inputValue.trim()) return

    if (currentQuestion) {
      handleAnswerQuestion()
      return
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I understand! Would you like me to help you find scholarships, review your documents, or answer some questions to strengthen your profile?",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const quickActions = [
    { label: 'Find Scholarships', icon: Search, action: handleFindScholarships },
    { label: 'Review My Essays', icon: FileText, action: handleReviewEssays },
    { label: 'New Questions', icon: HelpCircle, action: handleNewQuestions },
  ]

  const getAssetIcon = (type: string) => {
    switch (type) {
      case 'essay': return '📝'
      case 'transcript': return '📊'
      case 'resume': return '📄'
      case 'letter': return '✉️'
      default: return '📁'
    }
  }

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={onToggle}
        className={`fixed top-1/2 -translate-y-1/2 z-50 transition-all duration-300 ${
          isOpen ? 'right-[420px]' : 'right-0'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="glass-dark text-white py-4 px-2 rounded-l-xl flex flex-col items-center gap-2 hover:bg-neutral-700 transition-colors">
          {isOpen ? (
            <ChevronRight size={20} />
          ) : (
            <>
              <ChevronLeft size={20} />
              <div className="writing-vertical text-sm font-medium">AI Chat</div>
              <div className="w-2 h-2 rounded-full bg-warm-400 animate-pulse" />
            </>
          )}
        </div>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: 420, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 420, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-[420px] glass-dark text-white flex flex-col z-40"
          >
            {/* Header */}
            <div className="p-4 border-b border-neutral-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {showAssetsPage ? (
                    <button
                      onClick={() => setShowAssetsPage(false)}
                      className="w-10 h-10 rounded-xl bg-neutral-700 hover:bg-neutral-600 flex items-center justify-center transition-colors"
                    >
                      <ArrowLeft size={20} />
                    </button>
                  ) : (
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-warm-400 to-warm-600 flex items-center justify-center">
                      <Sparkles size={20} className="text-white" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold">{showAssetsPage ? 'My Assets' : 'Vici AI Assistant'}</h3>
                    <p className="text-xs text-neutral-400 flex items-center gap-1">
                      {showAssetsPage ? (
                        'Documents & Pre-fills'
                      ) : (
                        <>
                          <span className="w-2 h-2 rounded-full bg-green-400" />
                          Ready to help
                        </>
                      )}
                    </p>
                  </div>
                </div>
                {!showAssetsPage && (
                  <button
                    onClick={() => setShowAssetsPage(true)}
                    className="p-2 rounded-lg bg-neutral-700 hover:bg-neutral-600 transition-colors"
                    title="My Assets"
                  >
                    <FolderOpen size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* Content Area */}
            {showAssetsPage ? (
              /* Assets Page */
              <div className="flex-1 overflow-y-auto">
                {/* Filter Toggle */}
                <div className="p-4 border-b border-neutral-700">
                  <div className="flex items-center gap-2 p-1 bg-neutral-800 rounded-xl">
                    <button
                      onClick={() => setAssetsFilter('all')}
                      className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                        assetsFilter === 'all'
                          ? 'bg-warm-500 text-white'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <FolderOpen size={16} />
                      Everything
                    </button>
                    <button
                      onClick={() => setAssetsFilter('prefill')}
                      className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                        assetsFilter === 'prefill'
                          ? 'bg-warm-500 text-white'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <ClipboardList size={16} />
                      Pre-fills Only
                    </button>
                  </div>
                </div>

                {/* Assets List */}
                <div className="p-4 space-y-3">
                  {ALL_ASSETS
                    .filter(asset => assetsFilter === 'all' || asset.type === 'prefill')
                    .map((asset, index) => (
                      <motion.div
                        key={asset.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-neutral-800 rounded-xl p-4 hover:bg-neutral-700 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            asset.type === 'prefill' 
                              ? 'bg-gradient-to-br from-warm-400 to-warm-600' 
                              : asset.type === 'video'
                              ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                              : asset.type === 'essay'
                              ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                              : 'bg-neutral-700'
                          }`}>
                            {asset.type === 'prefill' ? (
                              <ClipboardList size={18} className="text-white" />
                            ) : asset.type === 'video' ? (
                              <span className="text-lg">🎥</span>
                            ) : asset.type === 'essay' ? (
                              <FileText size={18} className="text-white" />
                            ) : asset.type === 'transcript' ? (
                              <span className="text-lg">📊</span>
                            ) : asset.type === 'resume' ? (
                              <span className="text-lg">📄</span>
                            ) : (
                              <span className="text-lg">✉️</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{asset.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-neutral-500">{asset.createdAt}</span>
                              {asset.type === 'prefill' && asset.status && (
                                <span className={`text-xs px-2 py-0.5 rounded-full ${
                                  asset.status === 'complete' 
                                    ? 'bg-green-500/20 text-green-400'
                                    : asset.status === 'partial'
                                    ? 'bg-yellow-500/20 text-yellow-400'
                                    : 'bg-neutral-600 text-neutral-400'
                                }`}>
                                  {asset.status === 'complete' ? '✓ Complete' : asset.status === 'partial' ? '◐ Partial' : '○ Pending'}
                                </span>
                              )}
                            </div>
                            {asset.scholarshipName && (
                              <p className="text-xs text-warm-400 mt-1">For: {asset.scholarshipName}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 rounded-lg hover:bg-neutral-600 transition-colors" title="Preview">
                              <Eye size={16} className="text-neutral-400" />
                            </button>
                            <button className="p-2 rounded-lg hover:bg-neutral-600 transition-colors" title="Download">
                              <Download size={16} className="text-neutral-400" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}

                  {/* Empty state */}
                  {ALL_ASSETS.filter(asset => assetsFilter === 'all' || asset.type === 'prefill').length === 0 && (
                    <div className="text-center py-12">
                      <FolderOpen size={48} className="mx-auto text-neutral-600 mb-4" />
                      <p className="text-neutral-400">No assets found</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Chat Messages */
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                    message.role === 'user'
                      ? 'bg-warm-500'
                      : 'bg-gradient-to-br from-warm-400 to-warm-600'
                  }`}>
                    {message.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className={`flex-1 ${message.role === 'user' ? 'text-right' : ''}`}>
                    <div className={`inline-block px-4 py-3 rounded-2xl max-w-[90%] ${
                      message.role === 'user'
                        ? 'bg-warm-500 rounded-tr-sm'
                        : 'bg-neutral-800 rounded-tl-sm'
                    }`}>
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    </div>

                    {/* Scholarships List */}
                    {message.type === 'scholarships' && (
                      <div className="mt-3 space-y-2 text-left">
                        {scholarships.map((scholarship) => (
                          <div key={scholarship.id} className="bg-neutral-800 rounded-xl overflow-hidden">
                            <div 
                              className="p-3 flex items-start gap-3 cursor-pointer hover:bg-neutral-700 transition-colors"
                              onClick={() => handleScholarshipToggle(scholarship.id)}
                            >
                              <input
                                type="checkbox"
                                checked={scholarship.checked}
                                onChange={(e) => {
                                  e.stopPropagation()
                                  handleScholarshipCheck(scholarship.id)
                                }}
                                className="scholarship-check mt-1"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <a 
                                    href={scholarship.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="font-medium text-sm text-warm-300 hover:text-warm-200 hover:underline transition-colors flex items-center gap-1.5"
                                  >
                                    <span className="truncate">{scholarship.name}</span>
                                    <ExternalLink size={12} className="flex-shrink-0 opacity-70" />
                                  </a>
                                  <ChevronDown 
                                    size={16} 
                                    className={`text-neutral-400 transition-transform flex-shrink-0 ml-2 ${scholarship.expanded ? 'rotate-180' : ''}`} 
                                  />
                                </div>
                                <div className="flex items-center gap-3 mt-1">
                                  <span className="text-warm-400 font-semibold text-sm">{scholarship.amount}</span>
                                  <span className="text-neutral-500 text-xs">Due: {scholarship.deadline}</span>
                                </div>
                              </div>
                            </div>
                            
                            <AnimatePresence>
                              {scholarship.expanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-4 pb-3 pt-1 border-t border-neutral-700">
                                    <p className="text-xs text-neutral-400 mb-2">{scholarship.description}</p>
                                    <div className="flex flex-wrap gap-1">
                                      {scholarship.requirements.map((req, i) => (
                                        <span key={i} className="px-2 py-1 bg-neutral-700 rounded text-xs">
                                          {req}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                        
                        {scholarships.some(s => s.checked) && (
                          <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full py-2 bg-warm-500 hover:bg-warm-600 rounded-xl text-sm font-medium transition-colors"
                          >
                            Apply to {scholarships.filter(s => s.checked).length} Selected
                          </motion.button>
                        )}
                      </div>
                    )}

                    {/* Assets List */}
                    {message.type === 'assets' && (
                      <div className="mt-3 space-y-2 text-left">
                        <div className="flex items-center gap-2 mb-2">
                          <FolderOpen size={16} className="text-warm-400" />
                          <span className="text-xs text-neutral-400">Your Documents</span>
                        </div>
                        {assets.map((asset) => (
                          <div 
                            key={asset.id}
                            onClick={() => handleAssetSelect(asset.id)}
                            className={`asset-card p-3 bg-neutral-800 rounded-xl cursor-pointer border-2 ${
                              asset.selected ? 'border-warm-500 bg-warm-500/10' : 'border-transparent'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{getAssetIcon(asset.type)}</span>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{asset.name}</p>
                                <p className="text-xs text-neutral-500">{asset.lastModified}</p>
                              </div>
                              {asset.selected && (
                                <Check size={18} className="text-warm-400" />
                              )}
                            </div>
                          </div>
                        ))}
                        
                        {assets.some(a => a.selected) && (
                          <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            onClick={handleStartReview}
                            className="w-full py-2 bg-warm-500 hover:bg-warm-600 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"
                          >
                            <MessageSquare size={16} />
                            Start Review ({assets.filter(a => a.selected).length})
                          </motion.button>
                        )}
                      </div>
                    )}

                    {/* Question Card */}
                    {message.type === 'question' && message.data && 'question' in message.data && (
                      <div className="mt-3 text-left">
                        <div className="question-card bg-gradient-to-br from-warm-500/20 to-warm-600/10 border border-warm-500/30 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-3">
                            <span className="px-2 py-1 bg-warm-500/20 rounded text-xs font-medium text-warm-400">
                              {message.data.category}
                            </span>
                            <span className="text-xs text-neutral-500">
                              {message.data.progress} of {message.data.total}
                            </span>
                          </div>
                          <p className="text-sm font-medium">{message.data.question}</p>
                          <div className="mt-3 h-1 bg-neutral-700 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-warm-500 transition-all duration-500"
                              style={{ width: `${(message.data.progress / message.data.total) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <p className="text-xs text-neutral-500 mt-1 px-1">
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-warm-400 to-warm-600 flex items-center justify-center">
                    <Bot size={16} />
                  </div>
                  <div className="bg-neutral-800 px-4 py-3 rounded-2xl rounded-tl-sm">
                    <div className="typing-indicator flex gap-1">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
                </div>

                {/* Quick Actions */}
                {messages.length <= 2 && !currentQuestion && (
                  <div className="px-4 pb-2">
                    <p className="text-xs text-neutral-500 mb-2">Quick actions</p>
                    <div className="flex flex-col gap-2">
                      {quickActions.map((action, index) => (
                        <motion.button
                          key={action.label}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          onClick={action.action}
                          className="px-4 py-3 text-sm bg-neutral-800 hover:bg-neutral-700 rounded-xl transition-colors flex items-center gap-3 text-left"
                        >
                          <action.icon size={18} className="text-warm-400" />
                          <span>{action.label}</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input Area */}
                <div className="p-4 border-t border-neutral-700">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 relative">
                      <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={currentQuestion ? "Type your answer..." : "Ask me anything..."}
                        className="w-full bg-neutral-800 rounded-xl px-4 py-3 text-sm placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-warm-500/50 transition-all"
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSend}
                      disabled={!inputValue.trim()}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        inputValue.trim()
                          ? 'bg-warm-500 hover:bg-warm-600 text-white'
                          : 'bg-neutral-800 text-neutral-600'
                      }`}
                    >
                      <Send size={18} />
                    </motion.button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .writing-vertical {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}</style>
    </>
  )
}
