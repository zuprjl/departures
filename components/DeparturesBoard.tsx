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
      <div className="flex-1 flex items-center justify-center">
        <div className="font-mono text-[#2A3040] text-center" style={{ fontSize: 'clamp(0.8rem, 1.8vw, 1.1rem)', letterSpacing: '0.15em' }}>
          YOUR DESTINATION · · · · · · · · · · · AWAITING
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Column headers */}
      <div className="flex items-center gap-0 px-4 sm:px-8 py-2 border-b border-[#1A1F24]">
        <span className="font-mono text-[#2A3560] text-xs w-10 sm:w-14 shrink-0 tracking-widest">GATE</span>
        <span className="font-mono text-[#2A3560] text-xs hidden sm:block w-20 shrink-0 tracking-widest">FLIGHT</span>
        <span className="font-mono text-[#2A3560] text-xs flex-1 tracking-widest">DESTINATION</span>
        <span className="font-mono text-[#2A3560] text-xs w-28 sm:w-36 text-right tracking-widest">STATUS</span>
      </div>

      {/* Rows */}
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
