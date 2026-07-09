import { Settings, Volume2, VolumeX, Monitor, RotateCcw, Gauge } from 'lucide-react'
import { useState } from 'react'
import type { Settings as SettingsType } from '../types'
export function SettingsMenu({ settings, setSettings, reset }: { settings: SettingsType; setSettings: (s: SettingsType) => void; reset: () => void }) {
 const [open, setOpen] = useState(false); const toggle = <K extends keyof SettingsType>(key: K, val: SettingsType[K]) => setSettings({ ...settings, [key]: val })
 return <div className="settings"><button className="icon-button" onClick={() => setOpen(!open)} aria-label="Open terminal settings"><Settings size={19}/></button>{open && <div className="settings-menu"><button onClick={() => toggle('sound', !settings.sound)}>{settings.sound ? <Volume2/> : <VolumeX/>} Sound <b>{settings.sound ? 'ON' : 'OFF'}</b></button><button onClick={() => toggle('crt', !settings.crt)}><Monitor/> CRT overlay <b>{settings.crt ? 'ON' : 'OFF'}</b></button><button onClick={() => toggle('speed', settings.speed === 'normal' ? 'fast' : settings.speed === 'fast' ? 'slow' : 'normal')}><Gauge/> Type rate <b>{settings.speed.toUpperCase()}</b></button><button className="danger" onClick={reset}><RotateCcw/> Reset mission</button></div>}</div>
}
