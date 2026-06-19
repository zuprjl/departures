'use client'
import { motion } from 'framer-motion'

interface Props {
  onAdd: () => void
  ambientOn: boolean
  onToggleAmbient: () => void
}

export function BoardHeader({ onAdd, ambientOn, onToggleAmbient }: Props) {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="flex items-end justify-between px-4 sm:px-8 pt-8 pb-6 border-b border-[#1A1F24]"
    >
      <div>
        <h1
          className="font-mono font-bold text-[#E8DCC8] tracking-[0.15em] leading-none"
          style={{ fontSize: 'clamp(2.2rem, 7vw, 5.5rem)' }}
        >
          DEPARTURES
        </h1>
        <p
          className="font-mono text-[#4A5568] italic mt-2"
          style={{ fontSize: 'clamp(0.7rem, 1.2vw, 0.9rem)', letterSpacing: '0.08em' }}
        >
          Some dreams are delayed. Not cancelled.
        </p>
      </div>

      <div className="flex items-center gap-3 mb-1">
        {/* Ambient toggle */}
        <button
          onClick={onToggleAmbient}
          title={ambientOn ? 'Mute ambient sound' : 'Enable ambient sound'}
          className="font-mono text-[#3A4556] hover:text-[#6B7280] transition-colors text-xs tracking-widest border border-[#1E2530] px-3 py-2 hover:border-[#2A3540]"
          style={{ letterSpacing: '0.12em' }}
        >
          {ambientOn ? '◉ AMBIENT' : '○ AMBIENT'}
        </button>

        {/* Add button */}
        <button
          onClick={onAdd}
          className="font-mono text-[#E8DCC8] border border-[#E8DCC8]/30 hover:border-[#E8DCC8]/70 hover:bg-[#E8DCC8]/5 transition-all px-4 py-2 text-xs tracking-widest"
          style={{ letterSpacing: '0.12em' }}
        >
          + ADD DESTINATION
        </button>
      </div>
    </motion.header>
  )
}
