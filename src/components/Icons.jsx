export function ToolIcon({ name }) {
  const shared = 'h-9 w-9 shrink-0'

  if (name === 'HTML & CSS') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="#E5242A" d="M6 4h36l-3.3 37L24 46 9.3 41z" />
        <path fill="#FFC900" d="M24 42V8h15l-2.8 31z" />
        <path fill="#FFFFFF" d="M14 14h20l-.6 6H21l.6 6h11.2l-.8 9-8 2.2-8-2.2-.6-6h6l.2 2.2 2.4.7 2.4-.7.3-3H14.8z" />
      </svg>
    )
  }

  if (name === 'JavaScript') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <rect width="48" height="48" rx="5" fill="#FFC900" />
        <path fill="#000000" d="M31.2 35.5c1.1 1.8 2.5 3.1 5 3.1 2.1 0 3.4-.9 3.4-2.2 0-1.5-1.4-2.1-3.7-3l-1.3-.5c-3.7-1.6-6.1-3.5-6.1-7.7 0-3.8 2.9-6.7 7.5-6.7 3.3 0 5.6 1.1 7.3 4l-4 2.6c-.9-1.6-1.8-2.2-3.3-2.2-1.5 0-2.5.9-2.5 2.2 0 1.5 1 2.1 3.2 3l1.3.5c4.3 1.8 6.8 3.7 6.8 8 0 4.6-3.6 7.1-8.5 7.1-4.8 0-7.9-2.3-9.4-5.3zM13.7 35.8c.8 1.4 1.5 2.6 3.3 2.6 1.7 0 2.8-.7 2.8-3.3V18.9h5.1v16.3c0 5.3-3.1 7.7-7.6 7.7-4.1 0-6.4-2.1-7.6-4.7z" />
      </svg>
    )
  }

  if (name === 'React') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <g fill="none" stroke="#FFFFFF" strokeWidth="2">
          <ellipse cx="24" cy="24" rx="21" ry="8" />
          <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(120 24 24)" />
        </g>
        <circle cx="24" cy="24" r="4" fill="#FFFFFF" />
      </svg>
    )
  }

  if (name === 'Tailwind CSS') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="#FFFFFF" d="M24 10c-7 0-11 3.5-12 10.5 3-3.5 6.5-4.8 10.5-3.8 2.3.6 3.9 2.2 5.7 4 2.9 2.9 6.2 6.2 13.3 6.2 7 0 11-3.5 12-10.5-3 3.5-6.5 4.8-10.5 3.8-2.3-.6-3.9-2.2-5.7-4-2.9-2.9-6.2-6.2-13.3-6.2zM12 26.5c-7 0-11 3.5-12 10.5 3-3.5 6.5-4.8 10.5-3.8 2.3.6 3.9 2.2 5.7 4 2.9 2.9 6.2 6.2 13.3 6.2 7 0 11-3.5 12-10.5-3 3.5-6.5 4.8-10.5 3.8-2.3-.6-3.9-2.2-5.7-4-2.9-2.9-6.2-6.2-13.3-6.2z" transform="scale(.75) translate(8 2)" />
      </svg>
    )
  }

  if (name === 'Python') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="#FFFFFF" d="M24 4c-9 0-8.5 4-8.5 4v4h8.7v1.2H12S6 12.7 6 24s5.2 10.8 5.2 10.8h3.1v-5.2s-.2-5.2 5.1-5.2h8.7s4.9.1 4.9-4.7V9.2S34.1 4 24 4zm-4.8 3.3a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6z" />
        <path fill="#FFC900" d="M24 44c9 0 8.5-4 8.5-4v-4h-8.7v-1.2H36s6 .5 6-10.8-5.2-10.8-5.2-10.8h-3.1v5.2s.2 5.2-5.1 5.2h-8.7s-4.9-.1-4.9 4.7v10.5S13.9 44 24 44zm4.8-3.3a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6z" />
      </svg>
    )
  }

  if (name === 'C++') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <circle cx="24" cy="24" r="21" fill="#0A0A0A" />
        <path fill="#FFFFFF" d="M29 17.5a9 9 0 1 0 0 13l-3.5-3.2a4.5 4.5 0 1 1 0-6.6z" />
        <path fill="#FFFFFF" d="M35 19v4h4v3h-4v4h-3v-4h-4v-3h4v-4zm8 0v4h4v3h-4v4h-3v-4h-4v-3h4v-4z" />
      </svg>
    )
  }

  if (name === 'SQL') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <ellipse cx="24" cy="10" rx="17" ry="7" fill="#FFC900" />
        <path fill="#FFC900" d="M7 10v10c0 4 7.6 7 17 7s17-3 17-7V10c0 4-7.6 7-17 7S7 14 7 10z" />
        <path fill="#FFC900" d="M7 20v10c0 4 7.6 7 17 7s17-3 17-7V20c0 4-7.6 7-17 7S7 24 7 20z" />
      </svg>
    )
  }

  if (name === 'Machine Learning') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="none" stroke="#FFC900" strokeWidth="2.5" d="M18 8c-6 0-10 4-10 9 0 3 1.5 5.5 4 7-2 2-3 4.5-2 7 1 4 5 7 10 6 2 5 8 6 11 2 5 1 9-3 9-8 3-2 4-6 2-9 2-4 0-8-4-10-1-5-6-8-11-6-3-3-6-3-9-2z" />
        <circle cx="18" cy="18" r="2" fill="#FFC900" />
        <circle cx="31" cy="18" r="2" fill="#FFC900" />
        <circle cx="24" cy="30" r="2" fill="#FFC900" />
        <path stroke="#FFC900" strokeWidth="2" d="M18 18l6 12 7-12M24 30v8" />
      </svg>
    )
  }

  if (name === 'Git & GitHub') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="#E5242A" d="M44.7 21.4 26.6 3.3a4.2 4.2 0 0 0-5.9 0L16.4 7.6l5.1 5.1a5 5 0 0 1 6.3 6.4l4.9 4.9a5 5 0 1 1-3 3l-4.6-4.6v12a5 5 0 1 1-4.1-.1V21.7a5 5 0 0 1-2.7-6.5l-5-5L3.3 20.7a4.2 4.2 0 0 0 0 5.9l18.1 18.1a4.2 4.2 0 0 0 5.9 0l17.4-17.4a4.2 4.2 0 0 0 0-5.9z" />
      </svg>
    )
  }

  if (name === 'Visual Studio Code') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <path fill="#007ACC" d="m35.5 2-17.3 16L8.5 10 2 13v22l6.5 3 9.7-8 17.3 16L46 41V7z" />
        <path fill="#0A0A0A" d="M34 12 24 24l10 12z" />
        <path fill="#3BA9F2" d="m34 12 8 4v16l-8 4z" />
      </svg>
    )
  }

  if (name === 'ESP32 & Wokwi') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
        <rect x="10" y="10" width="28" height="28" rx="3" fill="#FFC900" />
        <rect x="16" y="16" width="16" height="16" rx="2" fill="#000000" />
        <g fill="#FFC900"><path d="M14 4h3v6h-3zM21 4h3v6h-3zM28 4h3v6h-3zM35 4h3v6h-3zM14 38h3v6h-3zM21 38h3v6h-3zM28 38h3v6h-3zM35 38h3v6h-3zM4 14h6v3H4zM4 21h6v3H4zM4 28h6v3H4zM4 35h6v3H4zM38 14h6v3h-6zM38 21h6v3h-6zM38 28h6v3h-6zM38 35h6v3h-6z" /></g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={shared}>
      <path fill="none" stroke="#FFC900" strokeWidth="3" d="M9 34c7-2 8-10 14-10 5 0 6 8 16 8" />
      <circle cx="9" cy="34" r="4" fill="#FFC900" />
      <circle cx="23" cy="24" r="4" fill="#FFC900" />
      <circle cx="39" cy="32" r="4" fill="#FFC900" />
      <path fill="#FFC900" d="M8 9h32v4H8zM8 15h18v4H8z" />
    </svg>
  )
}

export function ChannelIcon({ name }) {
  const shared = 'h-7 w-7 shrink-0'

  if (name === 'GitHub') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={shared} fill="currentColor">
        <path d="M12 .7a11.4 11.4 0 0 0-3.6 22.2c.6.1.8-.2.8-.5v-2.2c-3.4.7-4.1-1.4-4.1-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.4 3.6 1.1.1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.3-3.3c-.1-.3-.6-1.6.1-3.3 0 0 1-.3 3.4 1.3a11.8 11.8 0 0 1 6.2 0c2.4-1.6 3.4-1.3 3.4-1.3.7 1.7.2 3 .1 3.3a4.7 4.7 0 0 1 1.3 3.3c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5A11.4 11.4 0 0 0 12 .7z" />
      </svg>
    )
  }

  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={shared}>
        <rect width="24" height="24" rx="4" fill="#0A0A0A" />
        <path fill="#FFFFFF" d="M7.1 9.5H4.4V19h2.7zm-.1-3.1a1.6 1.6 0 1 0-3.2 0 1.6 1.6 0 0 0 3.2 0zM19.6 13.4c0-3-1.6-4.4-3.8-4.4-1.8 0-2.6 1-3 1.7V9.5h-2.7V19h2.7v-4.7c0-1.2.2-2.4 1.8-2.4 1.5 0 1.5 1.4 1.5 2.5V19h2.7z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={shared} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}
