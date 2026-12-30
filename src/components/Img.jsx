import { useState } from 'react'
import { CarFront } from 'lucide-react'

// Image with a graceful fallback if the photo cannot load
export default function Img({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-asphalt-700 to-asphalt-900 text-asphalt-400 ${className}`} role="img" aria-label={alt}>
        <CarFront size={48} />
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={className} />
}
