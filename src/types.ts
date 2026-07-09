export type Chapter = 1 | 2 | 3 | 4 | 5 | 6
export type Settings = { sound: boolean; crt: boolean; speed: 'slow' | 'normal' | 'fast' }
export type SavedMission = { name: string; chapter: Chapter; tokens: number; completed: boolean; booted: boolean }
export type Entry = { id: string; text: string; tone?: 'primary' | 'secondary' | 'warning' | 'error' | 'success' | 'muted'; delay?: number; instant?: boolean }
