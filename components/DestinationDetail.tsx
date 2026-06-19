'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Destination, Status } from '@/types'
import { STATUS_CONFIG, ALL_STATUSES } from '@/lib/destinations'
import { formatDate } from '@/lib/utils'

interface Props {
  destination: Destination | null
  onClose: () => void
  onStatusChange: (id: string, status: Status) => void
  onDelete: (id: string) => void
}

export function DestinationDetail({ destination, onClose, onStatusChange, onDelete }: Props) {
  const [confirmDelete, setConfirmDelete] = useState(false)

  const d = destination

  return (
    <AnimatePresence>
      {d && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            style={{ background: '#050402' }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.38 }}
            className="fixed right-0 top-0 bottom-0 z-50 overflow-y-auto"
            style={{
              width: 'min(380px, 100vw)',
              background: '#0C0904',
              borderLeft: '1px solid #1A1208',
              boxShadow: '-20px 0 60px rgba(0,0,0,0.6)',
            }}
          >
            {/* Warm top line */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(to right, transparent, rgba(160,95,18,0.2), transparent)' }}
            />

            {/* Header bar */}
            <div className="flex items-center justify-between px-7 py-5 border-b border-[#1A1208]">
              <span className="font-mono text-[#2A1E0A] text-xs tracking-[0.25em]">DEPARTURE DETAILS</span>
              <button
                onClick={onClose}
                className="font-mono text-[#2A1E0A] hover:text-[#7A6040] text-xl transition-colors leading-none"
              >
                ×
              </button>
            </div>

            <div className="px-7 py-8 space-y-0">
              {/* Destination */}
              <Section label="DESTINATION">
                <div
                  className="font-mono font-bold text-[#EDE3C8]"
                  style={{
                    fontSize: 'clamp(1.4rem, 4vw, 2rem)',
                    letterSpacing: '0.1em',
                    textShadow: '0 0 40px rgba(160,95,18,0.12)',
                  }}
                >
                  {d.destination}
                </div>
              </Section>

              <Divider />

              {/* Status */}
              <Section label="STATUS">
                <div
                  className="font-mono font-bold tracking-[0.1em]"
                  style={{ color: STATUS_CONFIG[d.status].color, fontSize: '1.05rem' }}
                >
                  {d.status}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {ALL_STATUSES.map(s => (
                    <button
                      key={s}
                      onClick={() => onStatusChange(d.id, s)}
                      className="font-mono text-xs px-2.5 py-1 transition-all"
                      style={{
                        border: `1px solid ${d.status === s ? STATUS_CONFIG[s].color : '#1A1208'}`,
                        color: d.status === s ? STATUS_CONFIG[s].color : '#3A2810',
                        background: d.status === s ? `${STATUS_CONFIG[s].color}12` : 'transparent',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </Section>

              {d.note && (
                <>
                  <Divider />
                  <Section label="TRAVEL NOTE">
                    <p
                      className="font-mono italic text-[#BFB090] text-sm leading-relaxed"
                      style={{ letterSpacing: '0.04em' }}
                    >
                      {d.note}
                    </p>
                  </Section>
                </>
              )}

              <Divider />

              <Section label="DATE ADDED">
                <span className="font-mono text-[#5A4530] text-sm tracking-wider">{formatDate(d.dateAdded)}</span>
              </Section>

              <Divider />

              <div className="flex gap-8">
                <Section label="GATE">
                  <span className="font-mono text-[#EDE3C8] text-xl tracking-widest">{d.gate}</span>
                </Section>
                <Section label="FLIGHT">
                  <span className="font-mono text-[#EDE3C8] text-xl tracking-widest">{d.flightCode}</span>
                </Section>
              </div>

              <Divider />

              {/* Remove */}
              <div className="pt-3">
                {!confirmDelete ? (
                  <button
                    onClick={() => setConfirmDelete(true)}
                    className="font-mono text-xs text-[#4A2020] hover:text-[#7A3030] tracking-[0.2em] transition-colors"
                  >
                    REMOVE FROM BOARD
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="font-mono text-[#7A3030] text-xs tracking-[0.2em]">CONFIRM REMOVAL?</div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => { onDelete(d.id); setConfirmDelete(false) }}
                        className="font-mono text-xs text-[#7A3030] border border-[#7A3030]/30 px-4 py-2 tracking-[0.15em] hover:bg-[#7A3030]/08 transition-colors"
                      >
                        REMOVE
                      </button>
                      <button
                        onClick={() => setConfirmDelete(false)}
                        className="font-mono text-xs text-[#3A2810] border border-[#1A1208] px-4 py-2 tracking-[0.15em] hover:border-[#2A1E0A] transition-colors"
                      >
                        KEEP
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="py-6">
      <div className="font-mono text-[#2A1E0A] text-xs tracking-[0.28em] mb-2.5">{label}</div>
      {children}
    </div>
  )
}

function Divider() {
  return <div style={{ borderTop: '1px solid #120E07' }} />
}
