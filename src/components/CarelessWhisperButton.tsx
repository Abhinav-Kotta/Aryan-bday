import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const source = 'https://www.myinstants.com/media/sounds/careless_whispers.mp3'

export default function CarelessWhisperButton() {
  const audio = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const toggle = async () => {
    audio.current ??= new Audio(source)
    if (playing) { audio.current.pause(); setPlaying(false); return }
    try { await audio.current.play(); setPlaying(true); audio.current.onended = () => setPlaying(false) } catch { setPlaying(false) }
  }
  return <button className="whisper-button" onClick={toggle} aria-label="Play Careless Whisper">{playing ? <Pause size={12}/> : <Play size={12}/>} <span>{playing ? 'PAUSE SAX' : 'PLAY SAX'}</span></button>
}
