import { Shield } from 'lucide-react'
import { SettingsMenu } from './SettingsMenu'
import type { Settings } from '../types'
export default function Header({ settings, setSettings, reset }: { settings: Settings; setSettings: (s: Settings) => void; reset: () => void }) {
 return <header><div className="brand"><Shield size={20}/><div><strong>MONKE LAND</strong><small>Archive build 20.08</small></div></div><div className="header-data"><span><em>STATUS:</em> CONNECTED</span><span><em>SECTOR:</em> 67</span><span><em>USER:</em> UNKNOWN</span></div><SettingsMenu settings={settings} setSettings={setSettings} reset={reset}/></header>
}
