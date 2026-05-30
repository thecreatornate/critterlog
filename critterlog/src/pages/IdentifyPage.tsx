import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { identifyResult, lineArtByScreen } from '../data/mock'
import { BackgroundLineArt, StatusBar } from '../components/Layout'
import { useApp } from '../context/AppContext'
import { readImageFile, useCamera } from '../hooks/useCamera'

export default function IdentifyPage() {
  const navigate = useNavigate()
  const { addToCollection, shareStub, showToast } = useApp()
  const result = identifyResult
  const [photo, setPhoto] = useState<string | null>(null)
  const [showLive, setShowLive] = useState(true)
  const galleryInputRef = useRef<HTMLInputElement>(null)
  const captureInputRef = useRef<HTMLInputElement>(null)
  const cameraLive = showLive
  const { videoRef, status, error, start, stop, capture } = useCamera(cameraLive)

  const handleCapture = () => {
    if (status === 'live') {
      const image = capture()
      if (image) {
        stop()
        setPhoto(image)
        setShowLive(false)
        return
      }
    }
    captureInputRef.current?.click()
  }

  const handleFile = async (file: File | undefined) => {
    if (!file?.type.startsWith('image/')) return
    try {
      const image = await readImageFile(file)
      stop()
      setPhoto(image)
      setShowLive(false)
    } catch {
      // ignore invalid reads
    }
  }

  const handlePreviewToggle = () => {
    if (!photo) return
    if (showLive) {
      setShowLive(false)
      stop()
    } else {
      setShowLive(true)
      void start()
    }
  }

  const handleRetake = () => {
    setPhoto(null)
    setShowLive(true)
  }

  const handleSave = () => {
    if (!photo) return
    addToCollection(result, photo)
    navigate(`/critter/${result.id}`, { state: { photo } })
  }

  return (
    <div className="page identify-page">
      <BackgroundLineArt items={lineArtByScreen.identify} dark />
      <div className="page-content page-scroll no-tab">
        <StatusBar dark />
        <div className="identify-header">
          <button type="button" className="icon-circle dark" aria-label="Close" onClick={() => navigate(-1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <div className="identify-title">Identify</div>
          <button
            type="button"
            className="icon-circle dark"
            aria-label="Flash"
            onClick={() => showToast('Flash not available in browser')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden>
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </button>
        </div>
        <div className="viewfinder-wrap">
          <div className="viewfinder">
            {photo && !showLive ? (
              <img src={photo} alt="Captured critter" />
            ) : (
              <>
                <video ref={videoRef} className="viewfinder-video" playsInline muted autoPlay />
                {status !== 'live' && (
                  <div className="viewfinder-placeholder">
                    {status === 'starting' && <span>Starting camera…</span>}
                    {status === 'error' && (
                      <div className="camera-error">
                        <p>{error}</p>
                        <button type="button" className="camera-retry" onClick={() => void start()}>
                          Try again
                        </button>
                      </div>
                    )}
                    {status === 'idle' && <span>Camera off</span>}
                  </div>
                )}
              </>
            )}
            <div className="viewfinder-overlay" />
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />
          </div>
          <div className="viewfinder-hint">
            {photo ? 'Photo captured — save or retake' : 'Center the critter in the frame'}
          </div>
          {photo && (
            <button type="button" className="retake-btn" onClick={handleRetake}>
              Retake
            </button>
          )}
        </div>

        {photo && (
          <div className="id-card">
            <div className="match-row">
              <span className="match-dot" />
              {result.match}% match · {result.season} · {result.region}
            </div>
            <div className="id-name display">{result.name}</div>
            <div className="id-scientific">{result.scientificName}</div>
            <div className="id-actions">
              <button type="button" className="id-save" onClick={handleSave}>
                Save to Collection
              </button>
              <button
                type="button"
                className="id-share"
                aria-label="Share"
                onClick={() => shareStub(result.name)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFFCC" strokeWidth="2" aria-hidden>
                  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                  <polyline points="16 6 12 2 8 6" />
                  <line x1="12" y1="2" x2="12" y2="15" />
                </svg>
              </button>
            </div>
          </div>
        )}

        <div className="shutter-bar">
          <button
            type="button"
            className="shutter-side"
            aria-label="Gallery"
            onClick={() => galleryInputRef.current?.click()}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFFCC" strokeWidth="2" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </button>
          <button type="button" className="shutter-main" aria-label="Shutter" onClick={handleCapture}>
            <span className="shutter-inner" />
          </button>
          <button
            type="button"
            className={`shutter-side${photo && !showLive ? ' active' : ''}`}
            aria-label={showLive ? 'View capture' : 'Live camera'}
            onClick={handlePreviewToggle}
            disabled={!photo}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFFCC" strokeWidth="2" aria-hidden>
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>

        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            void handleFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />
        <input
          ref={captureInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="sr-only"
          onChange={(e) => {
            void handleFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />
      </div>
    </div>
  )
}
