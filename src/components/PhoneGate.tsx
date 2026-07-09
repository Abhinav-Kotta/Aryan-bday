import { Laptop, LockKeyhole, Smartphone } from 'lucide-react'

export default function PhoneGate() {
  return <main className="phone-gate" role="alert" aria-live="assertive">
    <div className="phone-gate-card">
      <Smartphone size={34} aria-hidden="true" />
      <p className="gate-kicker"><LockKeyhole size={13}/> ACCESS TERMINAL LOCKED</p>
      <h1>DEVICE NOT CLEARED</h1>
      <p>This mission is calibrated for a larger command display.</p>
      <div className="laptop-instruction"><Laptop size={20}/><span>Open this link on a laptop to continue.</span></div>
      <small>MONKE LAND ARCHIVE · MOBILE ACCESS DENIED</small>
    </div>
  </main>
}
