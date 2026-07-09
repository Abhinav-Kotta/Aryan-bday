export default function CRTOverlay({ enabled }: { enabled: boolean }) {
  return enabled ? <><div className="scanlines" aria-hidden="true" /><div className="vignette" aria-hidden="true" /></> : null
}
