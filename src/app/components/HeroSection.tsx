'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Play, Music, Award, Users } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState, useMemo, useCallback, useRef } from 'react'

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const [pressedKey, setPressedKey] = useState<string | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)

  // Frequency mapping for piano notes (in Hz) - wrapped in useMemo
  const noteFrequencies = useMemo<Record<string, number>>(() => ({
    'C': 261.63, 'C#': 277.18, 'D': 293.66, 'D#': 311.13,
    'E': 329.63, 'F': 349.23, 'F#': 369.99, 'G': 392.00,
    'G#': 415.30, 'A': 440.00, 'A#': 466.16, 'B': 493.88
  }), [])

  // Initialize Audio Context with proper typing
  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      const AudioContextConstructor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioContextConstructor) return null
      audioContextRef.current = new AudioContextConstructor()
    }
    return audioContextRef.current
  }, [])

  // Play piano note with realistic envelope
  const playNote = useCallback(async (note: string, octave: number = 4, keyId: string) => {
    try {
      const frequency = noteFrequencies[note]
      if (!frequency) return

      setPressedKey(keyId)
      setTimeout(() => setPressedKey(null), 150)

      const audioContext = initAudio()
      if (!audioContext) return
      if (audioContext.state !== 'running') {
        await audioContext.resume()
      }
      if (audioContext.state !== 'running') return

      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      const filterNode = audioContext.createBiquadFilter()
      
      oscillator.type = 'triangle'
      oscillator.frequency.value = frequency * (octave === 4 ? 1 : octave === 3 ? 0.5 : 2)
      
      filterNode.type = 'lowpass'
      filterNode.frequency.value = 2800
      filterNode.Q.value = 0.8
      
      const now = audioContext.currentTime
      gainNode.gain.setValueAtTime(0, now)
      gainNode.gain.linearRampToValueAtTime(0.42, now + 0.015)
      gainNode.gain.exponentialRampToValueAtTime(0.16, now + 0.2)
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 1.35)
      
      oscillator.connect(filterNode)
      filterNode.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.start()
      oscillator.stop(now + 1.4)
      
    } catch (error) {
      console.error('Error playing note:', error)
    }
  }, [initAudio, noteFrequencies])

  // Get white key note with octave
  const getWhiteKeyNote = useCallback((index: number) => {
    const octave = 4 + Math.floor(index / 7)
    const noteIndex = index % 7
    const notes = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
    return { note: notes[noteIndex], octave, id: `white-${index}` }
  }, [])

  // Get black key note with octave
  const getBlackKeyNote = useCallback((index: number) => {
    const octave = 4 + Math.floor(index / 5)
    const noteIndex = index % 5
    const notes = ['C#', 'D#', 'F#', 'G#', 'A#']
    return { note: notes[noteIndex], octave, id: `black-${index}` }
  }, [])

  const floatingNotes = useMemo(() => {
    return [...Array(12)].map((_, i) => ({
      id: i,
      left: (i * 83) % 100,
      top: (i * 47) % 100,
      size: 20 + (i % 15),
      duration: 25 + (i % 15),
      delay: i * 0.8,
    }))
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [])

  if (!mounted) {
    return (
      <section className="relative min-h-screen flex items-start justify-center overflow-hidden bg-black">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 md:pt-8 pb-12 md:pb-16 w-full">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="order-1 lg:order-1 text-center lg:text-left">
              <div className="h-8 w-48 bg-white/5 rounded-full mx-auto lg:mx-0 mb-8 animate-pulse" />
              <div className="h-20 w-full bg-white/5 rounded-lg mb-6 animate-pulse" />
              <div className="h-12 w-3/4 bg-white/5 rounded-lg mb-8 animate-pulse" />
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <div className="h-12 w-40 bg-white/5 rounded-xl animate-pulse" />
                <div className="h-12 w-40 bg-white/5 rounded-xl animate-pulse" />
              </div>
            </div>
            <div className="order-2 lg:order-2 w-full">
              <div className="relative max-w-md lg:max-w-none mx-auto">
                <div className="flex h-40 sm:h-48 lg:h-56 w-full max-w-[620px] mx-auto">
                  {[...Array(14)].map((_, i) => (
                    <div key={i} className="min-w-0 flex-1 border-r border-white/10 bg-white/5 animate-pulse" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative min-h-screen flex items-start justify-center overflow-hidden">
      <div className="absolute inset-0 piano-key-pattern opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-linear-to-b from-black via-black/90 to-black pointer-events-none" />
      <div className="hero-blue-light absolute inset-0 pointer-events-none" />
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-radial-gradient from-yellow-400/10 via-transparent to-transparent" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingNotes.map((note) => (
          <motion.div
            key={note.id}
            className="absolute text-white/5 will-change-transform"
            style={{
              left: `${note.left}%`,
              top: `${note.top}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: note.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: note.delay,
            }}
          >
            <Music size={note.size} />
          </motion.div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 md:pt-8 pb-12 md:pb-16 w-full">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-1 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5 md:px-4 md:py-2 mb-6 md:mb-8"
            >
              <Award className="w-3 h-3 md:w-4 md:h-4 text-yellow-400" />
              <span className="text-xs md:text-sm text-white/80">Est. 2002 • 20+ Years of Excellence</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 md:mb-6"
            >
              <span className="text-white">Bliss in the</span>
              <br />
              <span className="bg-linear-to-r from-white to-yellow-400 bg-clip-text text-transparent">
                Art of Music
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-base sm:text-lg md:text-xl text-white/60 mb-6 md:mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Join 2000+ students worldwide in mastering piano, Keyboard, Carnatic, Guitar, flute and Drum-kit. 
              Experience world-class music education with personalized attention.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-8 md:mb-12 justify-center lg:justify-start"
            >
              <Link
                href="/register"
                prefetch={true}
                
                className="brand-button group relative px-6 md:px-8 py-3 md:py-4 font-semibold rounded-xl md:rounded-2xl text-sm md:text-base"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Start Your Journey
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" size={16} />
                </span>
              </Link>

              <Link
                href="/performances"
                prefetch={true}
                className="group px-6 md:px-8 py-3 md:py-4 border border-white/20 backdrop-blur-sm text-white font-semibold rounded-xl md:rounded-2xl hover:bg-white/5 transition-all flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <Play className="w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
                Watch Performances
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-4 md:gap-8 max-w-md mx-auto lg:mx-0"
            >
              {[
                { value: '2000+', label: 'Students', icon: Users },
                { value: '20+', label: 'Years', icon: Award },
                { value: '50+', label: 'Performances', icon: Music },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="w-4 h-4 md:w-6 md:h-6 text-yellow-400 mx-auto mb-1 md:mb-2" />
                  <div className="text-lg md:text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs md:text-sm text-white/40">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Piano Keyboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-2 w-full mt-8 lg:mt-0"
          >
            <div className="relative w-full max-w-[620px] mx-auto px-2">
              {/* White Keys */}
              <div className="relative flex h-40 sm:h-48 lg:h-56 w-full overflow-hidden rounded-t-xl border-x border-t border-white/15 bg-[#12151c] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
              <div className="flex h-full w-full">
                {[...Array(14)].map((_, i) => {
                  const { note, octave, id } = getWhiteKeyNote(i)
                  const isPressed = pressedKey === id
                  
                  return (
                    <motion.button
                      key={id}
                      type="button"
                      aria-label={`Play ${note}${octave}`}
                      onClick={() => playNote(note, octave, id)}
                      animate={{ y: isPressed ? 3 : 0 }}
                      transition={{ duration: 0.06 }}
                      className={`
                        relative h-full min-w-0 flex-1 border-r border-[#cbd0da] p-0
                        group 
                        cursor-pointer
                        transition-shadow
                        duration-75
                        ${isPressed 
                          ? 'bg-linear-to-b from-yellow-200 to-gray-300 shadow-inner' 
                          : 'bg-linear-to-b from-white to-gray-100 hover:from-gray-50 hover:to-gray-200'
                        }
                      `}
                    >
                      <div className={`
                        pointer-events-none absolute inset-0 rounded-t-lg transition-opacity duration-75
                        ${isPressed 
                          ? 'bg-yellow-400/30' 
                          : 'bg-linear-to-t from-yellow-400/0 via-yellow-400/0 to-yellow-400/10 opacity-0 group-hover:opacity-100'
                        }
                      `} />
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                        {note}
                      </div>
                    </motion.button>
                  )
                })}
              </div>

              {/* Black Keys */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-full">
                {[...Array(10)].map((_, i) => {
                  const { note, octave, id } = getBlackKeyNote(i)
                  const isPressed = pressedKey === id
                  const octaveIndex = Math.floor(i / 5)
                  const notePosition = [1, 2, 4, 5, 6][i % 5]
                  const width = (0.62 / 14) * 100
                  const left = ((octaveIndex * 7 + notePosition) / 14) * 100 - width / 2
                  
                  return (
                    <motion.button
                      key={id}
                      type="button"
                      aria-label={`Play ${note}${octave}`}
                      onClick={() => playNote(note, octave, id)}
                      animate={{ y: isPressed ? 3 : 0 }}
                      transition={{ duration: 0.06 }}
                      className={`
                        pointer-events-auto absolute top-0 z-10 h-[62%]
                        rounded-b-md border-x border-b border-black p-0
                        group 
                        cursor-pointer
                        transition-shadow
                        duration-75
                        ${isPressed 
                          ? 'bg-linear-to-b from-gray-700 to-black shadow-inner' 
                          : 'bg-linear-to-b from-gray-900 to-black hover:from-gray-800 hover:to-gray-900'
                        }
                      `}
                      style={{ left: `${left}%`, width: `${width}%` }}
                    >
                      <div className={`
                        pointer-events-none absolute inset-0 rounded-t-lg transition-opacity duration-75
                        ${isPressed 
                          ? 'bg-yellow-400/40' 
                          : 'bg-linear-to-t from-yellow-400/20 to-transparent opacity-0 group-hover:opacity-100'
                        }
                      `} />
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] text-yellow-400/60 opacity-0 group-hover:opacity-100 transition-opacity font-mono whitespace-nowrap">
                        {note}
                      </div>
                    </motion.button>
                  )
                })}
              </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
        className="absolute bottom-5 md:bottom-10 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-white/20 rounded-full flex justify-center">
          <div className="w-1 h-1.5 md:w-1 md:h-2 bg-yellow-400 rounded-full mt-2 animate-bounce" />
        </div>
      </motion.div>
    </section>
  )
}