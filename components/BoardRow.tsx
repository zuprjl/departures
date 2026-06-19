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
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: isNew ? 0.05 : index * 0.07, duration: 0.35, ease: 'easeOut' }}
      onClick={onClick}
      className="group flex items-center gap-0 cursor-pointer border-b border-[#1A1F24] hover:bg-[#111518] transition-colors duration-200 px-4 sm:px-8"
      style={{ minHeight: '3.2rem' }}
    >
      {/* Gate */}
      <span className="font-mono text-[#4A5568] text-xs sm:text-sm w-10 sm:w-14 shrink-0 select-none">
        {destination.gate}
      </span>

      {/* Flight code */}
      <span className="font-mono text-[#3A4556] text-xs hidden sm:block w-20 shrink-0 select-none">
        {destination.flightCode}
      </span>

      {/* Destination + dots */}
      <span className="flex-1 font-mono text-[#E8DCC8]" style={{ fontSize: 'clamp(0.85rem, 2vw, 1.15rem)', letterSpacing: '0.06em' }}>
        <SplitFlapText
          text={padDots(destination.destination).toUpperCase()}
          baseDelay={rowDelay}
        />
      </span>

      {/* Status */}
      <span
        className="font-mono font-bold text-right shrink-0 w-28 sm:w-36"
        style={{ color, fontSize: 'clamp(0.75rem, 1.5vw, 1rem)', letterSpacing: '0.05em' }}
      >
        <SplitFlapText
          text={destination.status}
          baseDelay={rowDelay + 200}
        />
      </span>
    </motion.div>
  )
}
