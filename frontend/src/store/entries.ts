// NOTE: your project already had a store/entries.ts that I never saw (it
// wasn't part of the files you uploaded), so this rewrite is a clean
// replacement built to match what the screenshots show: time logs and
// weekly activity logs are two separate lists per member, not one mixed
// list. If your real store looked different under the hood (API calls,
// Base44 data layer, etc.), treat this as the shape to adapt into that,
// not a drop-in replacement for backend logic.

export interface TimeEntry {
  id: string
  date: string
  checkIn: string
  checkOut: string
  note: string
}

export interface ActivityEntry {
  id: string
  week: number
  date: string
  title: string
  details: string
  images: string[]
}

function read<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T[]) : []
  } catch {
    return []
  }
}

function write<T>(key: string, list: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(list))
  } catch {
    // storage full or unavailable — fail silently, data just won't persist
  }
}

const timeKey = (memberId: string) => `time-entries:${memberId}`
const activityKey = (memberId: string) => `activity-entries:${memberId}`

export function getTimeEntriesFor(memberId: string): TimeEntry[] {
  return read<TimeEntry>(timeKey(memberId))
}
export function addTimeEntry(memberId: string, entry: TimeEntry) {
  const list = getTimeEntriesFor(memberId)
  list.unshift(entry)
  write(timeKey(memberId), list)
}
export function removeTimeEntry(memberId: string, entryId: string) {
  write(
    timeKey(memberId),
    getTimeEntriesFor(memberId).filter(e => e.id !== entryId)
  )
}

export function getActivityEntriesFor(memberId: string): ActivityEntry[] {
  return read<ActivityEntry>(activityKey(memberId))
}
export function addActivityEntry(memberId: string, entry: ActivityEntry) {
  const list = getActivityEntriesFor(memberId)
  list.unshift(entry)
  write(activityKey(memberId), list)
}
export function removeActivityEntry(memberId: string, entryId: string) {
  write(
    activityKey(memberId),
    getActivityEntriesFor(memberId).filter(e => e.id !== entryId)
  )
}