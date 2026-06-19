'use client'
import { Destination } from '@/types'
import { BoardRow } from './BoardRow'
import { motion } from 'framer-motion'

interface Props {
  destinations: Destination[]
  onSelect: (d: Destination) => void
  newId?: string | null
}

export function DeparturesBoard({ destinations, onSelect, newId }: Props) {
  if (destinations.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center relative z-10">
        <div
          className="font-mono text-[#2A1E0A] text-center"
          style={{ fontSize: 'clamp(0.75rem, 1.5vw, 1rem)', letterSpacing: '0.2em' }}
        >
          YOUR DESTINATION · · · · · · · · · · AWAITING
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto relative z-10">
      {/* Column headers */}
      <div className="flex items-center px-5 sm:px-10 py-2.5 border-b border-[#130F08]">
        <span className="font-mono text-[#2A1E0A] text-xs w-10 sm:w-14 shrink-0 tracking-[0.2em]">GATE</span>
        <span className="font-mono text-[#2A1E0A] text-xs hidden sm:block w-20 shrink-0 tracking-[0.2em]">FLIGHT</span>
        <span className="font-mono text-[#2A1E0A] text-xs flex-1 tracking-[0.2em]">DESTINATION</span>
        <span className="font-mono text-[#2A1E0A] text-xs w-24 sm:w-36 text-right tracking-[0.2em]">STATUS</span>
      </div>

      {destinations.map((d, i) => (
        <BoardRow
          key={d.id}
          destination={d}
          index={i}
          onClick={() => onSelect(d)}
          isNew={d.id === newId}
        />
      ))}
    </div>
  )
}
