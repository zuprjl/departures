'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Status, Destination } from '@/types'
import { ALL_STATUSES, STATUS_CONFIG } from '@/lib/destinations'
import { generateId, generateGate, generateFlightCode } from '@/lib/utils'

interface Props {
  open: boolean
  onClose: () => void
  onAdd: (d: Destination) => void
}

export function AddDestinationPanel({ open, onClose, onAdd }: Props) {
  const [dest, setDest] = useState('')
  const [status, setStatus] = useState<Status>('SCHEDULED')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!dest.trim()) { setError('DESTINATION REQUIRED'); return }
    const newDest: Destination = {
      id: generateId(),
      destination: dest.trim().toUpperCase().slice(0, 24),
      status,
      note: note.trim(),
      dateAdded: new Date().toISOString(),
      gate: generateGate(),
      flightCode: generateFlightCode(),
    }
    onAdd(newDest)
    setDest('')
    setNote('')
    setStatus('SCHEDULED')
    setError('')
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full max-w-lg bg-[#0A0D10] border border-[#1E2530] p-8 relative"
            style={{ boxShadow: '0 0 60px rgba(0,0,0,0.8)' }}
          >
            {/* Form header */}
            <div className="border-b border-[#1E2530] pb-5 mb-7">
              <div className="font-mono text-[#2A3560] text-xs tracking-[0.3em] mb-1">DREAM RESIDENCY MOVEMENT</div>
              <div className="font-mono text-[#E8DCC8] text-lg tracking-[0.2em]">ARRIVAL CARD</div>
              <div className="font-mono text-[#2A3560] text-xs tracking-[0.2em] mt-1">FORM DRM-01 · ALL FIELDS IN BLOCK CAPITALS</div>
            </div>

            <form onSubmit={submit} className="space-y-7">
              {/* Destination field */}
              <div>
                <label className="font-mono text-[#4A5568] text-xs tracking-[0.2em] block mb-2">
                  01. DESTINATION
                </label>
                <input
                  type="text"
                  value={dest}
                  onChange={e => { setDest(e.target.value.toUpperCase()); setError('') }}
                  maxLength={24}
                  placeholder="E.G. SPAIN, MOVE ON, NEW CAREER"
                  className="w-full bg-transparent border-b border-[#2A3540] text-[#E8DCC8] font-mono py-2 text-base tracking-[0.1em] placeholder:text-[#2A3540] focus:outline-none focus:border-[#E8DCC8]/40 transition-colors"
                  style={{ letterSpacing: '0.1em' }}
                  autoFocus
                />
                {error && (
                  <div className="font-mono text-[#8B3A3A] text-xs mt-1 tracking-widest">{error}</div>
                )}
              </div>

              {/* Status selector */}
              <div>
                <label className="font-mono text-[#4A5568] text-xs tracking-[0.2em] block mb-3">
                  02. CURRENT STATUS
                </label>
                <div className="flex flex-wrap gap-2">
                  {ALL_STATUSES.map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStatus(s)}
                      className="font-mono text-xs px-3 py-1.5 border transition-all duration-150 tracking-widest"
                      style={{
                        borderColor: status === s ? STATUS_CONFIG[s].color : '#1E2530',
                        color: status === s ? STATUS_CONFIG[s].color : '#4A5568',
                        background: status === s ? `${STATUS_CONFIG[s].color}10` : 'transparent',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Personal note */}
              <div>
                <label className="font-mono text-[#4A5568] text-xs tracking-[0.2em] block mb-2">
                  03. PERSONAL NOTE <span className="text-[#2A3560]">(OPTIONAL)</span>
                </label>
                <textarea
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="Not cancelled. Just delayed."
                  rows={2}
                  className="w-full bg-transparent border-b border-[#2A3540] text-[#C8BFAE] font-mono py-2 text-sm italic placeholder:text-[#2A3540] focus:outline-none focus:border-[#E8DCC8]/30 transition-colors resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 font-mono text-xs text-[#3A4556] border border-[#1E2530] py-3 tracking-widest hover:border-[#2A3540] transition-colors"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="flex-1 font-mono text-xs text-[#080A0C] bg-[#E8DCC8] py-3 tracking-widest hover:bg-[#D4C9A8] transition-colors"
                >
                  ADD TO BOARD
                </button>
              </div>
            </form>

            {/* Close X */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 font-mono text-[#2A3540] hover:text-[#4A5568] text-lg transition-colors"
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
