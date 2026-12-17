import { useEffect, useRef, useState } from 'react'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    return () => audio.pause()
  }, [])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
    } catch (playError) {
      console.error('Unable to play the background music.', playError)
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/let-him-cook.mp3"
        loop
        playsInline
        preload="metadata"
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <button
        type="button"
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Turn off Let Him Cook music' : 'Turn on Let Him Cook music'}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-white/15 bg-ink/90 px-4 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-2xl backdrop-blur-md transition-colors hover:border-gold hover:text-gold sm:bottom-7 sm:right-7"
      >
        <span className="flex h-5 items-end gap-0.5" aria-hidden="true">
          <i className={`w-0.5 rounded-full bg-gold ${isPlaying ? 'music-bar music-bar-one' : 'h-1'}`} />
          <i className={`w-0.5 rounded-full bg-gold ${isPlaying ? 'music-bar music-bar-two' : 'h-2'}`} />
          <i className={`w-0.5 rounded-full bg-gold ${isPlaying ? 'music-bar music-bar-three' : 'h-1.5'}`} />
        </span>
        {isPlaying ? 'Music off' : 'Music on'}
      </button>
    </>
  )
}
