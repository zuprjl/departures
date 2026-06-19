'use client'
import { useState, useEffect, useRef } from 'react'
import { Destination, Status } from '@/types'
import { SEED_DESTINATIONS } from '@/lib/destinations'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { DeparturesBoard } from '@/components/DeparturesBoard'
import { BoardHeader } from '@/components/BoardHeader'
import { AddDestinationPanel } from '@/components/AddDestinationPanel'
import { DestinationDetail } from '@/components/DestinationDetail'
import { startAmbient, stopAmbient } from '@/lib/sounds'

export default function Home() {
  const [destinations, setDestinations, loaded] = useLocalStorage<Destination[]>('departures-v1', SEED_DESTINATIONS)
  const [ambientOn, setAmbientOn, ambientLoaded] = useLocalStorage<boolean>('departures-ambient', false)
  const [showAdd, setShowAdd] = useState(false)
  const [selected, setSelected] = useState<Destination | null>(null)
  const [newId, setNewId] = useState<string | null>(null)
  const ambientStarted = useRef(false)

  useEffect(() => {
    if (!ambientLoaded) return
    if (ambientOn && !ambientStarted.current) {
      ambientStarted.current = true
      startAmbient()
    } else if (!ambientOn && ambientStarted.current) {
      ambientStarted.current = false
      stopAmbient()
    }
  }, [ambientOn, ambientLoaded])

  function handleAdd(d: Destination) {
    setDestinations(prev => [d, ...prev])
    setNewId(d.id)
    setTimeout(() => setNewId(null), 3000)
  }

  function handleStatusChange(id: string, status: Status) {
    setDestinations(prev => prev.map(d => d.id === id ? { ...d, status } : d))
    setSelected(prev => prev && prev.id === id ? { ...prev, status } : prev)
  }

  function handleDelete(id: string) {
    setDestinations(prev => prev.filter(d => d.id !== id))
    setSelected(null)
  }

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#080602] flex items-center justify-center">
        <div className="font-mono text-[#2A1E0A] text-xs tracking-[0.3em]">LOADING BOARD...</div>
      </div>
    )
  }

  return (
    <div className="departures-root bg-[#080602] flex flex-col" style={{ height: '100dvh', overflow: 'hidden' }}>
      <BoardHeader
        onAdd={() => setShowAdd(true)}
        ambientOn={ambientOn}
        onToggleAmbient={() => setAmbientOn(prev => !prev)}
      />

      <DeparturesBoard
        destinations={destinations}
        onSelect={setSelected}
        newId={newId}
      />

      <AddDestinationPanel
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={handleAdd}
      />

      <DestinationDetail
        destination={selected}
        onClose={() => setSelected(null)}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  )
}
