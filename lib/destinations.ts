import { Destination, Status } from '@/types'

export const STATUS_CONFIG: Record<Status, { color: string; label: string }> = {
  'BOARDING':   { color: '#C8922A', label: 'BOARDING' },
  'FINAL CALL': { color: '#C8922A', label: 'FINAL CALL' },
  'GATE OPEN':  { color: '#7A9A5A', label: 'GATE OPEN' },
  'ON TIME':    { color: '#7A9A5A', label: 'ON TIME' },
  'DELAYED':    { color: '#A08050', label: 'DELAYED' },
  'TAXIING':    { color: '#A08050', label: 'TAXIING' },
  'SCHEDULED':  { color: '#7A8AAA', label: 'SCHEDULED' },
  'DEPARTED':   { color: '#4A5060', label: 'DEPARTED' },
  'CANCELLED':  { color: '#7A3030', label: 'CANCELLED' },
}

export const ALL_STATUSES: Status[] = [
  'SCHEDULED',
  'ON TIME',
  'GATE OPEN',
  'BOARDING',
  'FINAL CALL',
  'TAXIING',
  'DELAYED',
  'DEPARTED',
  'CANCELLED',
]

export const SEED_DESTINATIONS: Destination[] = [
  { id: '1', destination: 'MADRID',         status: 'DELAYED',    note: 'Not cancelled. Just delayed.', dateAdded: new Date().toISOString(), gate: 'T4', flightCode: 'DRM 101' },
  { id: '2', destination: 'MOVE ON',        status: 'BOARDING',   note: 'The gate is open.',            dateAdded: new Date().toISOString(), gate: 'B7', flightCode: 'DRM 247' },
  { id: '3', destination: 'NEW CAREER',     status: 'FINAL CALL', note: 'Last chance. Go.',              dateAdded: new Date().toISOString(), gate: 'C1', flightCode: 'DRM 312' },
  { id: '4', destination: 'LOVE AGAIN',     status: 'SCHEDULED',  note: 'It will come.',                dateAdded: new Date().toISOString(), gate: 'D4', flightCode: 'DRM 418' },
  { id: '5', destination: 'HEALING',        status: 'GATE OPEN',  note: 'Walk through.',                dateAdded: new Date().toISOString(), gate: 'E2', flightCode: 'DRM 509' },
  { id: '6', destination: 'START BUSINESS', status: 'TAXIING',    note: 'On the runway.',               dateAdded: new Date().toISOString(), gate: 'F9', flightCode: 'DRM 622' },
]
