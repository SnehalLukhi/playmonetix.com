import { useState } from 'react'

// Image with a gradient backdrop. If the photo cannot load, the backdrop stays and the image is dropped.
const Photo = ({ src, fallback, alt, className = '', imgClassName = '', width, height }) => {
  const [cur, setCur] = useState(src)
  const [failed, setFailed] = useState(false)
  const onError = () => {
    if (fallback && cur !== fallback) setCur(fallback)
    else setFailed(true)
  }
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-primary-700 via-violet-700 to-fuchsia-700 ${className}`}>
      {!failed && (
        <img src={cur} alt={alt} loading="lazy" decoding="async" width={width} height={height} onError={onError} className={`h-full w-full object-cover ${imgClassName}`} />
      )}
    </div>
  )
}

export default Photo
