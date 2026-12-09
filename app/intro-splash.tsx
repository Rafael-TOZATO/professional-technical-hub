
"use client"

import { useEffect, useState } from 'react'

const INTRO_SESSION_KEY = 'professional-hub-intro-seen'

export default function IntroSplash() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_SESSION_KEY) === '1') return

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        sessionStorage.setItem(INTRO_SESSION_KEY, '1')
        return
      }

      setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  function closeIntro() {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1')
    } catch {
      // A indisponibilidade do armazenamento não deve impedir o acesso ao site.
    }

    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      className="intro-splash"
      role="dialog"
      aria-label="Apresentação do Professional Technical Hub"
    >
      <video
        className="intro-splash-video"
        src="/banner_inicio_app.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={closeIntro}
        onError={closeIntro}
      />

      <button
        className="intro-splash-skip"
        type="button"
        onClick={closeIntro}
      >
        Pular apresentação <span aria-hidden="true">↗</span>
      </button>
    </div>
  )
}
