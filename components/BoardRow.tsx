'use client'
import { motion } from 'framer-motion'
import { Destination } from '@/types'
import { STATUS_CONFIG } from '@/lib/destinations'
import { SplitFlapText } from './SplitFlapText'

interface Props {
  destination: Destination
  index: number
  onClick: () => void
  isNew?: boolean
}

const DEST_WIDTH = 22

function padDots(text: string): string {
  const t = text.slice(0, DEST_WIDTH)
  return t + ' ' + '·'.repeat(Math.max(0, DEST_WIDTH - t.length))
}

export function BoardRow({ destination, index, onClick, isNew }: Props) {
  const { color } = STATUS_CONFIG[destination.status]
  const rowDelay = isNew ? 0 : index * 80

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: isNew ? 0.05 : index * 0.06, duration: 0.5, ease: 'easeOut' }}
      onClick={onClick}
      className="group flex items-center cursor-pointer border-b border-[#130F08] transition-all duration-300 px-5 sm:px-10"
      style={{
        minHeight: '3.4rem',
        background: 'transparent',
      }}
      whileHover={{ backgroundColor: 'rgba(100, 60, 10, 0.06)' }}
    >
      {/* Gate */}
      <span className="font-mono text-[#3A2A14] text-xs w-10 sm:w-14 shrink-0 select-none tracking-wider">
        {destination.gate}
      </span>

      {/* Flight code */}
      <span className="font-mono text-[#2A1E0A] text-xs hidden sm:block w-20 shrink-0 select-none">
        {destination.flightCode}
      </span>

      {/* Destination + dots */}
      <span
        className="flex-1 font-mono text-[#EDE3C8]"
        style={{ fontSize: 'clamp(0.82rem, 1.8vw, 1.1rem)', letterSpacing: '0.07em' }}
      >
        <SplitFlapText
          text={padDots(destination.destination).toUpperCase()}
          baseDelay={rowDelay}
        />
      </span>

      {/* Status */}
      <span
        className="font-mono font-bold text-right shrink-0 w-24 sm:w-36"
        style={{ color, fontSize: 'clamp(0.62rem, 1.3vw, 0.95rem)', letterSpacing: '0.06em' }}
      >
        <SplitFlapText
          text={destination.status}
          baseDelay={rowDelay + 200}
        />
      </span>
    </motion.div>
  )
}
