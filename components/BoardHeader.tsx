'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Props {
  onAdd: () => void
  ambientOn: boolean
  onToggleAmbient: () => void
}

function LiveClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="font-mono text-[#6B5030] tabular-nums" style={{ letterSpacing: '0.12em' }}>
      {time}
    </span>
  )
}

export function BoardHeader({ onAdd, ambientOn, onToggleAmbient }: Props) {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, delay: 0.1 }}
      className="relative z-10 px-5 sm:px-10 pt-7 sm:pt-10 pb-5 sm:pb-7 border-b border-[#1A1408]"
    >
      {/* Terminal identity bar */}
      <div className="flex items-center justify-between mb-5 sm:mb-7">
        <div className="font-mono text-[#4A3520] text-xs tracking-[0.25em]">
          TERMINAL 4 · MADRID-BARAJAS · DRM
        </div>
        <div className="flex items-center gap-5">
          <LiveClock />
          <button
            onClick={onToggleAmbient}
            className="font-mono text-[#4A3520] hover:text-[#7A6040] transition-colors text-xs tracking-[0.2em]"
          >
            {ambientOn ? '◉ ATMOSPHERE' : '○ ATMOSPHERE'}
          </button>
        </div>
      </div>

      {/* Main title */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1
            className="font-mono font-bold text-[#EDE3C8] leading-none"
            style={{
              fontSize: 'clamp(2.4rem, 8vw, 6rem)',
              letterSpacing: '0.12em',
              textShadow: '0 0 80px rgba(160, 95, 18, 0.15)',
            }}
          >
            DEPARTURES
          </h1>
          <p
            className="font-mono text-[#5A4530] italic mt-3"
            style={{ fontSize: 'clamp(0.65rem, 1.1vw, 0.85rem)', letterSpacing: '0.1em' }}
          >
            Some dreams are delayed. Not cancelled.
          </p>
        </div>

        {/* Add — minimal, not a CTA */}
        <button
          onClick={onAdd}
          className="font-mono text-[#7A6040] hover:text-[#C8A870] transition-colors duration-300 text-xs tracking-[0.2em] mb-1 shrink-0"
        >
          + add destination
        </button>
      </div>
    </motion.header>
  )
}
