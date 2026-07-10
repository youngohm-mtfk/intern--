export interface TimeEntry {
  id: string
  date: string // ISO date
  week: number
  checkIn?: string
  checkOut?: string
  title?: string
  details?: string
  images?: string[]
}

const STORAGE_KEY = 'intren_entries_v1'

function readAll() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }
  catch { return {} }
}

function writeAll(data: Record<string, TimeEntry[]>){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function getEntriesFor(memberId: string|number){
  const data = readAll()
  return (data[String(memberId)] || []).slice().sort((a,b)=> new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function addEntry(memberId: string|number, entry: TimeEntry){
  const data = readAll()
  const list = data[String(memberId)] || []
  list.unshift(entry)
  data[String(memberId)] = list
  writeAll(data)
}

export function updateEntry(memberId: string|number, entry: TimeEntry){
  const data = readAll()
  const list = data[String(memberId)] || []
  const idx = list.findIndex((e:any)=> e.id === entry.id)
  if(idx>-1) list[idx] = entry
  data[String(memberId)] = list
  writeAll(data)
}

export function removeEntry(memberId: string|number, id: string){
  const data = readAll()
  const list = (data[String(memberId)] || []).filter((e:any)=> e.id !== id)
  data[String(memberId)] = list
  writeAll(data)
}
