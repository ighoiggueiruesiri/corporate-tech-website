import { useEffect, useState } from 'react'

export default function Spinner() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      id="spinner"
      className={visible ? 'show' : ''}
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        background: '#080808',
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        transition: 'opacity 0.5s ease-out, visibility 0s linear 0.5s',
        pointerEvents: visible ? 'all' : 'none',
      }}
    >
      <div
        className="spinner-border"
        style={{ width: '3rem', height: '3rem' }}
        role="status"
      >
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  )
}
