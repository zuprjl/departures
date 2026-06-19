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
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 z-50 bg-[#080A0C] border-l border-[#1A1F24] overflow-y-auto"
            style={{ width: 'min(380px, 100vw)' }}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#1A1F24]">
              <span className="font-mono text-[#2A3560] text-xs tracking-[0.25em]">FLIGHT INFORMATION</span>
              <button
                onClick={onClose}
                className="font-mono text-[#2A3540] hover:text-[#6B7280] text-lg transition-colors"
              >
                ×
              </button>
            </div>

            <div className="px-6 py-8 space-y-0">
              {/* Destination */}
              <Section label="DESTINATION">
                <div
                  className="font-mono font-bold text-[#E8DCC8]"
                  style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', letterSpacing: '0.1em' }}
                >
                  {d.destination}
                </div>
              </Section>

              <Divider />

              {/* Status — clickable cycle */}
              <Section label="STATUS">
                <div className="font-mono font-bold" style={{ color: STATUS_CONFIG[d.status].color, fontSize: '1.1rem', letterSpacing: '0.1em' }}>
                  {d.status}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {ALL_STATUSES.map(s => (
                    <button
                      key={s}
                      onClick={() => onStatusChange(d.id, s)}
                      className="font-mono text-xs px-2.5 py-1 border transition-all"
                      style={{
                        borderColor: d.status === s ? STATUS_CONFIG[s].color : '#1E2530',
                        color: d.status === s ? STATUS_CONFIG[s].color : '#3A4556',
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
                  <Section label="NOTE">
                    <p className="font-mono italic text-[#C8BFAE] text-sm leading-relaxed" style={{ letterSpacing: '0.03em' }}>
                      {d.note}
                    </p>
                  </Section>
                </>
              )}

              <Divider />

              <Section label="DATE ADDED">
                <span className="font-mono text-[#6B7280] text-sm tracking-wider">{formatDate(d.dateAdded)}</span>
              </Section>

              <Divider />

              <div className="flex gap-6">
                <Section label="GATE">
                  <span className="font-mono text-[#E8DCC8] text-lg tracking-widest">{d.gate}</span>
                </Section>
                <Section label="FLIGHT">
                  <span className="font-mono text-[#E8DCC8] text-lg tracking-widest">{d.flightCode}</span>
                </Section>
              </div>

              <Divider />

              {/* Delete */}
              <div className="pt-2">
                {!confirmDelete ? (
                  <button
                    onClick={() => setConfirmDelete(true)}
                    className="font-mono text-xs text-[#5A2A2A] hover:text-[#8B3A3A] tracking-widest transition-colors"
                  >
                    REMOVE FROM BOARD
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="font-mono text-[#8B3A3A] text-xs tracking-widest">CONFIRM REMOVAL?</div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => { onDelete(d.id); setConfirmDelete(false) }}
                        className="font-mono text-xs text-[#8B3A3A] border border-[#8B3A3A]/40 px-4 py-2 tracking-widest hover:bg-[#8B3A3A]/10 transition-colors"
                      >
                        REMOVE
                      </button>
                      <button
                        onClick={() => setConfirmDelete(false)}
                        className="font-mono text-xs text-[#3A4556] border border-[#1E2530] px-4 py-2 tracking-widest hover:border-[#2A3540] transition-colors"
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
    <div className="py-5">
      <div className="font-mono text-[#2A3560] text-xs tracking-[0.25em] mb-2">{label}</div>
      {children}
    </div>
  )
}

function Divider() {
  return <div className="border-t border-[#141820]" />
}
