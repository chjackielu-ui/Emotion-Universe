export type HabitId = 'sleep' | 'water' | 'exercise' | 'study' | 'earlySleep'

export interface HabitDefinition {
  id: HabitId
  name: string
  description: string
  icon: string
  toneClass: string
  category: 'health' | 'focus' | 'routine'
}

export type HabitRecordMap = Partial<Record<HabitId, Record<string, boolean>>>

export interface HabitsStateData {
  records: HabitRecordMap
}
