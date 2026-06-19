export type Status =
  | 'BOARDING'
  | 'GATE OPEN'
  | 'SCHEDULED'
  | 'DELAYED'
  | 'FINAL CALL'
  | 'DEPARTED'
  | 'CANCELLED'
  | 'TAXIING'
  | 'ON TIME'

export interface Destination {
  id: string
  destination: string
  status: Status
  note: string
  dateAdded: string
  gate: string
  flightCode: string
}
