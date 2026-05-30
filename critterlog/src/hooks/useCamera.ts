import { useCallback, useEffect, useRef, useState } from 'react'

type CameraStatus = 'idle' | 'starting' | 'live' | 'error'

export function useCamera(enabled: boolean) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [status, setStatus] = useState<CameraStatus>('idle')
  const [error, setError] = useState<string | null>(null)

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
  }, [])

  const start = useCallback(async () => {
    if (!enabled) return
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus('error')
      setError('Camera is not supported in this browser.')
      return
    }
    if (!window.isSecureContext) {
      setStatus('error')
      setError('Camera needs a secure connection. Use HTTPS or tap the shutter to open your camera.')
      return
    }

    stop()
    setStatus('starting')
    setError(null)

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 1280 },
        },
        audio: false,
      })
      streamRef.current = stream
      const video = videoRef.current
      if (video) {
        video.srcObject = stream
        await video.play()
      }
      setStatus('live')
    } catch (err) {
      stop()
      setStatus('error')
      if (err instanceof DOMException) {
        if (err.name === 'NotAllowedError') {
          setError('Camera access was denied. Allow camera permission or pick a photo from your library.')
        } else if (err.name === 'NotFoundError') {
          setError('No camera was found on this device.')
        } else {
          setError('Could not start the camera. Tap the shutter to take a photo instead.')
        }
      } else {
        setError('Could not start the camera.')
      }
    }
  }, [enabled, stop])

  useEffect(() => {
    if (enabled) {
      void start()
    } else {
      stop()
      setStatus('idle')
    }
    return stop
  }, [enabled, start, stop])

  const capture = useCallback((): string | null => {
    const video = videoRef.current
    if (!video || video.readyState < 2 || !video.videoWidth) return null

    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    ctx.drawImage(video, 0, 0)
    return canvas.toDataURL('image/jpeg', 0.92)
  }, [])

  return { videoRef, status, error, start, stop, capture }
}

export function readImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result)
      else reject(new Error('Could not read image'))
    }
    reader.onerror = () => reject(reader.error ?? new Error('Could not read image'))
    reader.readAsDataURL(file)
  })
}
