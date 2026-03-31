import { useEffect, useRef } from 'react'

export default function VideoModal({ src, onClose }) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (src && videoRef.current) {
      videoRef.current.src = src
      videoRef.current.load()
      videoRef.current.play().catch(() => {})
    }
    return () => {
      if (videoRef.current) {
        videoRef.current.pause()
        videoRef.current.src = ''
      }
    }
  }, [src])

  if (!src) return null

  return (
    <div
      className="modal fade show"
      style={{ display: 'block', background: 'rgba(0,0,0,0.85)', zIndex: 1055 }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content bg-transparent border-0">
          <div className="modal-header border-0 p-0 mb-2">
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body p-0">
            <video
              ref={videoRef}
              className="w-100 rounded"
              controls
              style={{ maxHeight: '80vh' }}
            >
              <source type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </div>
  )
}
