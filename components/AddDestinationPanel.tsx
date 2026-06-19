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
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(5, 4, 2, 0.88)', backdropFilter: 'blur(3px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg relative"
            style={{
              background: '#0C0904',
              border: '1px solid #1E1508',
              boxShadow: '0 0 80px rgba(0,0,0,0.9), inset 0 1px 0 rgba(160,95,18,0.06)',
            }}
          >
            {/* Warm light suggestion at top of card */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(to right, transparent, rgba(160,95,18,0.3), transparent)' }}
            />

            <div className="px-8 sm:px-10 py-9">
              {/* Form header */}
              <div className="border-b border-[#1A1208] pb-6 mb-8">
                <div className="font-mono text-[#3A2810] text-xs tracking-[0.28em] mb-1">
                  DREAM RESIDENCY MOVEMENT
                </div>
                <div
                  className="font-mono text-[#C8A870] tracking-[0.2em]"
                  style={{ fontSize: '1.15rem' }}
                >
                  ARRIVAL CARD
                </div>
                <div className="font-mono text-[#2A1E0A] text-xs tracking-[0.18em] mt-1.5">
                  FORM DRM-01 · TERMINAL 4 · ALL FIELDS IN BLOCK CAPITALS
                </div>
              </div>

              <form onSubmit={submit} className="space-y-8">
                {/* Destination */}
                <div>
                  <label className="font-mono text-[#5A4030] text-xs tracking-[0.22em] block mb-3">
                    01. DESTINATION
                  </label>
                  <input
                    type="text"
                    value={dest}
                    onChange={e => { setDest(e.target.value.toUpperCase()); setError('') }}
                    maxLength={24}
                    placeholder="E.G. SPAIN, MOVE ON, NEW CAREER"
                    className="w-full bg-transparent border-b text-[#EDE3C8] font-mono py-2 tracking-[0.1em] focus:outline-none transition-colors"
                    style={{
                      fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
                      borderColor: '#2A1E0A',
                      caretColor: '#C8922A',
                    }}
                    onFocus={e => e.target.style.borderColor = '#5A3A10'}
                    onBlur={e => e.target.style.borderColor = '#2A1E0A'}
                    autoFocus
                  />
                  <style>{`input::placeholder { color: #2A1E0A; }`}</style>
                  {error && (
                    <div className="font-mono text-[#7A3030] text-xs mt-1.5 tracking-widest">{error}</div>
                  )}
                </div>

                {/* Status */}
                <div>
                  <label className="font-mono text-[#5A4030] text-xs tracking-[0.22em] block mb-3">
                    02. CURRENT STATUS
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ALL_STATUSES.map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStatus(s)}
                        className="font-mono text-xs px-3 py-1.5 transition-all duration-150 tracking-widest"
                        style={{
                          border: `1px solid ${status === s ? STATUS_CONFIG[s].color : '#1E1508'}`,
                          color: status === s ? STATUS_CONFIG[s].color : '#4A3520',
                          background: status === s ? `${STATUS_CONFIG[s].color}10` : 'transparent',
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Travel Note */}
                <div>
                  <label className="font-mono text-[#5A4030] text-xs tracking-[0.22em] block mb-3">
                    03. TRAVEL NOTE <span className="text-[#2A1E0A]">(OPTIONAL)</span>
                  </label>
                  <textarea
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    placeholder="Not cancelled. Just delayed."
                    rows={2}
                    className="w-full bg-transparent border-b text-[#BFB090] font-mono py-2 text-sm italic focus:outline-none transition-colors resize-none"
                    style={{
                      borderColor: '#1E1508',
                      caretColor: '#C8922A',
                      letterSpacing: '0.04em',
                    }}
                    onFocus={e => e.target.style.borderColor = '#3A2810'}
                    onBlur={e => e.target.style.borderColor = '#1E1508'}
                  />
                  <style>{`textarea::placeholder { color: #2A1A08; font-style: italic; }`}</style>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 font-mono text-xs text-[#3A2810] border border-[#1A1208] py-3 tracking-[0.18em] hover:border-[#2A1E0A] hover:text-[#5A4030] transition-all"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="flex-1 font-mono text-xs py-3 tracking-[0.18em] transition-colors"
                    style={{
                      background: '#C8922A',
                      color: '#080602',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#D4A84A')}
                    onMouseLeave={e => (e.currentTarget.style.background = '#C8922A')}
                  >
                    ADD TO BOARD
                  </button>
                </div>
              </form>
            </div>

            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-5 font-mono text-[#2A1E0A] hover:text-[#5A4030] text-xl transition-colors"
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
