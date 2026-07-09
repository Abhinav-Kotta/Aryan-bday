import { useEffect, useRef, useState } from 'react'
import BootSequence from './components/BootSequence'
import Header from './components/Header'
import MissionManager from './components/MissionManager'
import CRTOverlay from './components/CRTOverlay'
import PhoneGate from './components/PhoneGate'
import { AudioManager } from './lib/audio'
import type { Settings } from './types'
const defaultSettings: Settings = { sound: false, crt: true, speed: 'normal' }
const isPhone = () => /android.*mobile|iphone|ipod|iemobile|windows phone|opera mini/i.test(navigator.userAgent)
export default function App() { const [phone] = useState(isPhone); const [boot,setBoot]=useState(()=>localStorage.getItem('imperial-mission') ? true : false); const [settings,setSettings]=useState<Settings>(()=>({...defaultSettings,...JSON.parse(localStorage.getItem('imperial-settings')||'{}')})); const audio = useRef(new AudioManager(settings.sound)); useEffect(()=>{audio.current.setEnabled(settings.sound);localStorage.setItem('imperial-settings',JSON.stringify(settings))},[settings]); const reset=()=>{if(confirm('Purge all mission data and restart?')){localStorage.removeItem('imperial-mission');window.location.reload()}}; if(phone) return <div className="app-shell"><CRTOverlay enabled={settings.crt}/><PhoneGate/></div>; return <div className="app-shell"><CRTOverlay enabled={settings.crt}/>{boot?<><Header settings={settings} setSettings={setSettings} reset={reset}/><MissionManager settings={settings} audio={audio.current} reset={reset}/></>:<BootSequence done={()=>{audio.current.boot();setBoot(true)}}/>}</div> }
