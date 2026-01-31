'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Camera,
  Upload,
  Video,
  VideoOff,
  Mic,
  MicOff,
  FileText,
  X,
  Check,
  AlertCircle,
  Sparkles,
  Square,
  Circle,
  Play,
  RotateCcw
} from 'lucide-react'

type Mode = 'camera' | 'upload'
type RecordingState = 'idle' | 'recording' | 'paused' | 'recorded'

interface UploadedFile {
  name: string
  size: number
  type: string
}

export default function MediaCapture() {
  const [mode, setMode] = useState<Mode>('camera')
  const [isCameraOn, setIsCameraOn] = useState(false)
  const [isMicOn, setIsMicOn] = useState(true)
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [recordingState, setRecordingState] = useState<RecordingState>('idle')
  const [recordingTime, setRecordingTime] = useState(0)
  
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const startCamera = useCallback(async () => {
    try {
      setCameraError(null)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720, facingMode: 'user' },
        audio: isMicOn
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setIsCameraOn(true)
      }
    } catch (err) {
      setCameraError('Camera access denied. Please allow camera permissions.')
      console.error('Camera error:', err)
    }
  }, [isMicOn])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setIsCameraOn(false)
    setRecordingState('idle')
    setRecordingTime(0)
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
  }, [])

  const toggleCamera = () => {
    if (isCameraOn) {
      stopCamera()
    } else {
      startCamera()
    }
  }

  const toggleMic = () => {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0]
      if (audioTrack) {
        audioTrack.enabled = !isMicOn
      }
    }
    setIsMicOn(!isMicOn)
  }

  const startRecording = () => {
    setRecordingState('recording')
    setRecordingTime(0)
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1)
    }, 1000)
  }

  const stopRecording = () => {
    setRecordingState('recorded')
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
  }

  const resetRecording = () => {
    setRecordingState('idle')
    setRecordingTime(0)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    return () => {
      stopCamera()
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [stopCamera])

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = Array.from(e.dataTransfer.files)
    processFiles(files)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      processFiles(files)
    }
  }

  const processFiles = (files: File[]) => {
    const validFiles = files.filter(file => 
      file.type.includes('pdf') || 
      file.type.includes('document') ||
      file.type.includes('image') ||
      file.type.includes('text') ||
      file.type.includes('video')
    )
    
    const newFiles: UploadedFile[] = validFiles.map(file => ({
      name: file.name,
      size: file.size,
      type: file.type
    }))
    
    setUploadedFiles(prev => [...prev, ...newFiles])
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <div className="flex flex-col h-full">
      {/* Mode Toggle */}
      <div className="flex justify-center mb-6">
        <div className="glass rounded-2xl p-1.5 flex gap-1">
          <button
            onClick={() => { setMode('camera'); stopCamera() }}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
              mode === 'camera'
                ? 'bg-warm-500 text-white shadow-lg shadow-warm-500/30'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-warm-100'
            }`}
          >
            <Camera size={18} />
            Record
          </button>
          <button
            onClick={() => { setMode('upload'); stopCamera() }}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
              mode === 'upload'
                ? 'bg-warm-500 text-white shadow-lg shadow-warm-500/30'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-warm-100'
            }`}
          >
            <Upload size={18} />
            Upload
          </button>
        </div>
      </div>

      {/* Main Media Area */}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          {mode === 'camera' ? (
            <motion.div
              key="camera"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {/* Camera View */}
              <div className="relative h-full rounded-3xl overflow-hidden glass glow-border">
                {isCameraOn ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover scale-x-[-1]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-cream-100 to-cream-200">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="w-32 h-32 rounded-full bg-warm-100 flex items-center justify-center mb-6 border-2 border-warm-200"
                    >
                      <VideoOff size={48} className="text-warm-400" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-neutral-800 mb-2">Share Your Story</h3>
                    <p className="text-neutral-500 text-sm mb-2">Express your personal story once, apply to many scholarships</p>
                    <p className="text-neutral-400 text-xs">Click the button below to start your camera</p>
                    
                    {cameraError && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 flex items-center gap-2 text-red-500 bg-red-50 px-4 py-2 rounded-lg"
                      >
                        <AlertCircle size={16} />
                        <span className="text-sm">{cameraError}</span>
                      </motion.div>
                    )}
                  </div>
                )}

                {/* Camera Overlay */}
                {isCameraOn && (
                  <div className="absolute inset-0 pointer-events-none">
                    {/* Top overlay */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-auto">
                      {recordingState === 'recording' ? (
                        <div className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full">
                          <div className="recording-dot" />
                          <span className="text-sm font-medium">{formatTime(recordingTime)}</span>
                        </div>
                      ) : recordingState === 'recorded' ? (
                        <div className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full">
                          <Check size={16} />
                          <span className="text-sm font-medium">Recorded {formatTime(recordingTime)}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 glass px-3 py-2 rounded-full">
                          <div className="w-2 h-2 rounded-full bg-green-500" />
                          <span className="text-sm font-medium text-neutral-700">Camera Ready</span>
                        </div>
                      )}
                      
                      <div className="glass px-4 py-2 rounded-full flex items-center gap-2">
                        <Sparkles size={16} className="text-warm-500" />
                        <span className="text-sm text-neutral-700">AI will transcribe</span>
                      </div>
                    </div>

                    {/* Bottom gradient */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                )}

                {/* Control bar */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleMic}
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isMicOn
                        ? 'glass hover:bg-warm-100'
                        : 'bg-red-500 hover:bg-red-600 text-white'
                    }`}
                  >
                    {isMicOn ? <Mic size={22} className="text-neutral-700" /> : <MicOff size={22} />}
                  </motion.button>

                  {!isCameraOn ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleCamera}
                      className="w-16 h-16 rounded-full bg-warm-500 hover:bg-warm-600 text-white flex items-center justify-center transition-all duration-300 shadow-lg shadow-warm-500/30"
                    >
                      <Video size={24} />
                    </motion.button>
                  ) : recordingState === 'idle' ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={startRecording}
                      className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-all duration-300 shadow-lg shadow-red-500/30"
                    >
                      <Circle size={24} fill="currentColor" />
                    </motion.button>
                  ) : recordingState === 'recording' ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={stopRecording}
                      className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-all duration-300 shadow-lg shadow-red-500/30"
                    >
                      <Square size={20} fill="currentColor" />
                    </motion.button>
                  ) : (
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={resetRecording}
                        className="w-14 h-14 rounded-full glass hover:bg-warm-100 flex items-center justify-center transition-all duration-300"
                      >
                        <RotateCcw size={20} className="text-neutral-700" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center transition-all duration-300 shadow-lg shadow-green-500/30"
                      >
                        <Check size={24} />
                      </motion.button>
                    </div>
                  )}

                  {isCameraOn && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={stopCamera}
                      className="w-14 h-14 rounded-full glass hover:bg-red-50 flex items-center justify-center transition-all duration-300"
                    >
                      <X size={22} className="text-red-500" />
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {/* Upload Zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`h-full rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer flex flex-col items-center justify-center ${
                  isDragging
                    ? 'border-warm-500 bg-warm-100'
                    : 'border-warm-300 hover:border-warm-400 glass'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.mp4,.mov"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                <motion.div
                  animate={isDragging ? { scale: 1.1, y: -10 } : { scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="flex flex-col items-center"
                >
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 ${
                    isDragging ? 'bg-warm-200' : 'bg-warm-100'
                  }`}>
                    <Upload size={40} className={isDragging ? 'text-warm-600' : 'text-warm-500'} />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-neutral-800 mb-2">
                    {isDragging ? 'Drop files here' : 'Upload your documents'}
                  </h3>
                  <p className="text-neutral-500 mb-4">
                    Drag & drop or click to browse
                  </p>
                  <p className="text-neutral-400 text-sm">
                    Essays, transcripts, videos, or any supporting documents
                  </p>
                </motion.div>

                {/* Uploaded files list */}
                {uploadedFiles.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 w-full max-w-md px-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <h4 className="text-sm font-medium text-neutral-500 mb-3">
                      Uploaded files ({uploadedFiles.length})
                    </h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {uploadedFiles.map((file, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center justify-between glass px-4 py-3 rounded-xl"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-warm-100 flex items-center justify-center">
                              <FileText size={18} className="text-warm-500" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-neutral-800 truncate max-w-[200px]">
                                {file.name}
                              </p>
                              <p className="text-xs text-neutral-400">
                                {formatFileSize(file.size)}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Check size={16} className="text-green-500" />
                            <button
                              onClick={() => removeFile(index)}
                              className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center transition-colors"
                            >
                              <X size={16} className="text-red-400" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
