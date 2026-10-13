import React, { useEffect, useState, useRef, useCallback } from 'react'
import type { KeyItem } from './rowButtons'
import {
  fRowGroups,
  mainRow1,
  mainRow2,
  mainRow3,
  mainRow4,
  mainRow5,
  navRow0,
  navRow1,
  navRow2,
  navArrowUpRow,
  navArrowDownRow,
  numpadRow1,
  numpadGridKeys
} from './rowButtons'
import { defaultPassages, type Passage } from './passages'

interface LastKeyInfo {
  code: string
  label: string
}

interface FadingLine {
  id: number
  text: string
}

export default function App() {
  const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set())
  const [audioEnabled, setAudioEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('keyboard_audio')
    return saved !== null ? saved === 'true' : true
  })
  const [volume, setVolume] = useState<number>(0.8)
  const [capsLockActive, setCapsLockActive] = useState<boolean>(false)
  const [numLockActive, setNumLockActive] = useState<boolean>(true)
  const [scrollLockActive, setScrollLockActive] = useState<boolean>(false)
  const [lastKey, setLastKey] = useState<LastKeyInfo | null>(null)
  const [keyCount, setKeyCount] = useState<number>(0)
  const [theme, setTheme] = useState<'cyan' | 'amber' | 'emerald' | 'magenta' | 'classic'>('cyan')

  // Typing Prompter State
  const [passages, setPassages] = useState<Passage[]>(defaultPassages)
  const [selectedPassageId, setSelectedPassageId] = useState<string>('three-body-orbit')
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(0)
  const [currentCharIndex, setCurrentCharIndex] = useState<number>(0)
  const [fadingLines, setFadingLines] = useState<FadingLine[]>([])
  const [hasMistake, setHasMistake] = useState<boolean>(false)
  const [customModalOpen, setCustomModalOpen] = useState<boolean>(false)
  const [customTextDraft, setCustomTextDraft] = useState<string>('')
  const [prompterVisible, setPrompterVisible] = useState<boolean>(true)

  // Typing Stats Tracking
  const [wpm, setWpm] = useState<number>(0)
  const [accuracy, setAccuracy] = useState<number>(100)
  const totalCorrectCharsRef = useRef<number>(0)
  const totalMistakesRef = useRef<number>(0)
  const typingStartTimeRef = useRef<number | null>(null)
  const lineCounterRef = useRef<number>(0)

  const activePassage = passages.find(p => p.id === selectedPassageId) || passages[0]
  const currentLine = activePassage.lines[currentLineIndex] || ''
  const nextLine = activePassage.lines[currentLineIndex + 1] || null
  const isPassageCompleted = currentLineIndex >= activePassage.lines.length

  // Audio playback pool for zero-latency polyphony
  const audioPoolRef = useRef<HTMLAudioElement[]>([])
  const audioIndexRef = useRef(0)

  useEffect(() => {
    const pool: HTMLAudioElement[] = []
    for (let i = 0; i < 12; i++) {
      const audio = new Audio(`${import.meta.env.BASE_URL}buttonClickSound.wav`)
      audio.preload = 'auto'
      audio.volume = 0.8
      pool.push(audio)
    }
    audioPoolRef.current = pool
  }, [])

  useEffect(() => {
    audioPoolRef.current.forEach(audio => {
      audio.volume = volume
    })
  }, [volume])

  const playSound = useCallback(() => {
    if (!audioEnabled) return
    const pool = audioPoolRef.current
    if (pool.length > 0) {
      const sound = pool[audioIndexRef.current]
      audioIndexRef.current = (audioIndexRef.current + 1) % pool.length
      sound.currentTime = 0
      sound.play().catch(err => { void err })
    }
  }, [audioEnabled])

  const toggleAudio = useCallback(() => {
    setAudioEnabled(prev => {
      const next = !prev
      localStorage.setItem('keyboard_audio', String(next))
      if (next) {
        setTimeout(() => {
          try {
            const previewAudio = new Audio(`${import.meta.env.BASE_URL}buttonClickSound.wav`)
            previewAudio.volume = volume
            previewAudio.play().catch(err => { void err })
          } catch (err) {
            void err
          }
        }, 30)
      }
      return next
    })
  }, [volume])

  // Restart or reset typing test
  const handleRestart = useCallback(() => {
    setCurrentLineIndex(0)
    setCurrentCharIndex(0)
    setFadingLines([])
    setHasMistake(false)
    setWpm(0)
    setAccuracy(100)
    totalCorrectCharsRef.current = 0
    totalMistakesRef.current = 0
    typingStartTimeRef.current = null
  }, [])

  const handlePassageSelect = (id: string) => {
    setSelectedPassageId(id)
    handleRestart()
  }

  // Load custom text
  const handleSaveCustomText = () => {
    const parsedLines = customTextDraft
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)

    if (parsedLines.length === 0) return

    const customPassage: Passage = {
      id: `custom-${Date.now()}`,
      title: 'Custom Passage',
      subtitle: 'The Three-Body Problem Excerpt',
      lines: parsedLines
    }

    setPassages(prev => [customPassage, ...prev.filter(p => !p.id.startsWith('custom-'))])
    setSelectedPassageId(customPassage.id)
    setCustomModalOpen(false)
    setCustomTextDraft('')
    handleRestart()
  }

  // Handle typing progression logic
  const processTypedChar = useCallback((char: string) => {
    if (isPassageCompleted || !currentLine) return

    if (typingStartTimeRef.current === null) {
      typingStartTimeRef.current = performance.now()
    }

    const expectedChar = currentLine[currentCharIndex]

    if (char === expectedChar) {
      totalCorrectCharsRef.current += 1
      setHasMistake(false)

      // Calculate WPM and Accuracy
      if (typingStartTimeRef.current !== null) {
        const elapsedMinutes = (performance.now() - typingStartTimeRef.current) / 60000
        if (elapsedMinutes > 0.01) {
          const words = totalCorrectCharsRef.current / 5
          setWpm(Math.round(words / elapsedMinutes))
        }
      }

      const totalAttempts = totalCorrectCharsRef.current + totalMistakesRef.current
      if (totalAttempts > 0) {
        setAccuracy(Math.round((totalCorrectCharsRef.current / totalAttempts) * 100))
      }

      // If reached end of current line -> trigger beautiful fade away!
      if (currentCharIndex + 1 >= currentLine.length) {
        lineCounterRef.current += 1
        const lineId = lineCounterRef.current
        setFadingLines(prev => [...prev, { id: lineId, text: currentLine }])

        // Advance to next line
        setCurrentLineIndex(idx => idx + 1)
        setCurrentCharIndex(0)

        // Clean up fading line after animation completes
        setTimeout(() => {
          setFadingLines(prev => prev.filter(item => item.id !== lineId))
        }, 750)
      } else {
        setCurrentCharIndex(idx => idx + 1)
      }
    } else {
      // Mistake typed
      totalMistakesRef.current += 1
      const totalAttempts = totalCorrectCharsRef.current + totalMistakesRef.current
      setAccuracy(Math.round((totalCorrectCharsRef.current / totalAttempts) * 100))
      setHasMistake(true)
    }
  }, [currentLine, currentCharIndex, isPassageCompleted])

  // Key event listeners
  useEffect(() => {
    const preventKeys = new Set([
      'Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
      'PageUp', 'PageDown', 'Home', 'End', 'ContextMenu', 'F1', 'F3'
    ])

    function handleKeyDown(e: KeyboardEvent) {
      if (preventKeys.has(e.code)) {
        e.preventDefault()
      }

      // Modifier state detection
      setCapsLockActive(e.getModifierState('CapsLock'))
      setNumLockActive(e.getModifierState('NumLock'))
      setScrollLockActive(e.getModifierState('ScrollLock'))

      if (!e.repeat) {
        playSound()
        setLastKey({
          code: e.code,
          label: e.key.length === 1 ? e.key.toUpperCase() : e.code
        })
        setKeyCount(c => c + 1)

        // Typing prompter character evaluation
        if (prompterVisible && !isPassageCompleted) {
          if (e.key === 'Backspace') {
            if (currentCharIndex > 0) {
              setCurrentCharIndex(idx => idx - 1)
              setHasMistake(false)
            }
          } else if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
            processTypedChar(e.key)
          }
        }
      }

      setActiveKeys(prev => {
        if (prev.has(e.code)) return prev
        const next = new Set(prev)
        next.add(e.code)
        return next
      })
    }

    function handleKeyUp(e: KeyboardEvent) {
      setCapsLockActive(e.getModifierState('CapsLock'))
      setNumLockActive(e.getModifierState('NumLock'))
      setScrollLockActive(e.getModifierState('ScrollLock'))

      setActiveKeys(prev => {
        if (!prev.has(e.code)) return prev
        const next = new Set(prev)
        next.delete(e.code)
        return next
      })
    }

    function handleBlur() {
      setActiveKeys(new Set())
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', handleBlur)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', handleBlur)
    }
  }, [playSound, prompterVisible, isPassageCompleted, currentCharIndex, processTypedChar])

  // Virtual key interaction handlers
  const handleKeyPointerDown = (item: KeyItem) => {
    setActiveKeys(prev => {
      const next = new Set(prev)
      next.add(item.code)
      return next
    })
    playSound()
    setLastKey({
      code: item.code,
      label: item.label || item.code
    })
    setKeyCount(c => c + 1)

    // Virtual toggle for lock keys on click
    if (item.code === 'CapsLock') setCapsLockActive(prev => !prev)
    if (item.code === 'NumLock') setNumLockActive(prev => !prev)
    if (item.code === 'ScrollLock') setScrollLockActive(prev => !prev)

    // Virtual key input to typing prompter
    if (prompterVisible && !isPassageCompleted) {
      if (item.code === 'Backspace') {
        if (currentCharIndex > 0) {
          setCurrentCharIndex(idx => idx - 1)
          setHasMistake(false)
        }
      } else if (item.code === 'Space') {
        processTypedChar(' ')
      } else if (item.label && item.label.length === 1) {
        // If Shift or Caps is active, use uppercase, else check lowercase
        const expected = currentLine[currentCharIndex]
        if (expected) {
          if (expected.toUpperCase() === item.label.toUpperCase()) {
            processTypedChar(expected)
          } else {
            processTypedChar(item.label)
          }
        }
      }
    }
  }

  const handleKeyPointerUp = (item: KeyItem) => {
    setActiveKeys(prev => {
      if (!prev.has(item.code)) return prev
      const next = new Set(prev)
      next.delete(item.code)
      return next
    })
  }

  const renderKey = (item: KeyItem, customClass?: string) => {
    const isActive = activeKeys.has(item.code)
    const classList = [
      'button',
      item.widthClass || '',
      item.extraClass || '',
      customClass || '',
      isActive ? 'active' : ''
    ].filter(Boolean).join(' ')

    return (
      <button
        key={item.code}
        id={`key-${item.code}`}
        type="button"
        className={classList}
        onPointerDown={(e) => {
          e.preventDefault()
          handleKeyPointerDown(item)
        }}
        onPointerUp={() => handleKeyPointerUp(item)}
        onPointerLeave={() => handleKeyPointerUp(item)}
        aria-label={item.label || item.code}
      >
        {item.subLabel && <span className="sub-text">{item.subLabel}</span>}
        <span className="main-text">{item.label}</span>
      </button>
    )
  }

  return (
    <div className={`keyboard-app theme-${theme}`}>
      {/* Top Controls & Telemetry Header */}
      <header className="keyboard-header">
        <div className="header-brand">
          <div className="brand-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <line x1="6" y1="8" x2="6" y2="8" />
              <line x1="10" y1="8" x2="10" y2="8" />
              <line x1="14" y1="8" x2="14" y2="8" />
              <line x1="18" y1="8" x2="18" y2="8" />
              <line x1="6" y1="12" x2="6" y2="12" />
              <line x1="10" y1="12" x2="10" y2="12" />
              <line x1="14" y1="12" x2="14" y2="12" />
              <line x1="18" y1="12" x2="18" y2="12" />
              <line x1="7" y1="16" x2="17" y2="16" />
            </svg>
          </div>
          <div className="brand-text">
            <h1 className="brand-title">DESKTOP KEYBOARD</h1>
            <span className="brand-subtitle">Standard 104-Key ANSI Mechanical Layout</span>
          </div>
        </div>

        <div className="header-telemetry">
          <div className="telemetry-pill">
            <span className="telemetry-label">LAST PRESSED:</span>
            <span className="telemetry-value">
              {lastKey ? (
                <>
                  <strong>{lastKey.label}</strong> <small>({lastKey.code})</small>
                </>
              ) : (
                <span className="telemetry-idle">None</span>
              )}
            </span>
          </div>

          <div className="telemetry-pill">
            <span className="telemetry-label">KEYSTROKES:</span>
            <span className="telemetry-value count">{keyCount}</span>
          </div>
        </div>

        <div className="header-actions">
          {/* Audio Toggle Button */}
          <button
            id="audio-toggle-button"
            type="button"
            className={`audio-toggle-btn ${audioEnabled ? 'is-enabled' : 'is-muted'}`}
            onClick={toggleAudio}
            title={audioEnabled ? "Click to mute audio" : "Click to enable audio"}
          >
            <span className="audio-icon-wrap">
              {audioEnabled ? (
                <svg className="audio-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              ) : (
                <svg className="audio-svg muted" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              )}
            </span>
            <span className="audio-label-group">
              <span className="audio-title">AUDIO</span>
              <span className="audio-status">{audioEnabled ? 'ON' : 'OFF'}</span>
            </span>
            <span className={`audio-indicator-led ${audioEnabled ? 'on' : 'off'}`} />
          </button>

          {/* Volume Control */}
          <div className="volume-control" title={`Sound Volume: ${Math.round(volume * 100)}%`}>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="volume-slider"
              aria-label="Volume level"
            />
            <span className="volume-percent">{Math.round(volume * 100)}%</span>
          </div>

          {/* Theme Selector */}
          <div className="theme-selector" title="Switch Backlight Theme">
            {(['cyan', 'amber', 'emerald', 'magenta', 'classic'] as const).map(t => (
              <button
                key={t}
                className={`theme-dot theme-${t} ${theme === t ? 'active' : ''}`}
                onClick={() => setTheme(t)}
                title={`Theme: ${t}`}
                aria-label={`Theme ${t}`}
              />
            ))}
          </div>

          {/* Prompter Toggle Button */}
          <button
            type="button"
            className={`reset-btn ${prompterVisible ? 'active-toggle' : ''}`}
            onClick={() => setPrompterVisible(prev => !prev)}
            title="Toggle Three-Body Typing Prompter"
          >
            {prompterVisible ? 'Hide Prompter' : 'Show Prompter'}
          </button>

          {/* Clear / Reset Active Keys Button */}
          <button
            type="button"
            className="reset-btn"
            onClick={() => setActiveKeys(new Set())}
            title="Release any stuck keys"
          >
            Clear Keys
          </button>
        </div>
      </header>

      {/* Line-by-Line "Three-Body Problem" Fading Typing Prompter */}
      {prompterVisible && (
        <section className="typing-prompter" aria-label="Book Typing Prompter">
          <div className="prompter-topbar">
            <div className="prompter-title-wrap">
              <span className="prompter-badge">THREE-BODY TYPING</span>
              <h2 className="prompter-title">{activePassage.title}</h2>
              <span className="prompter-subtitle">— {activePassage.subtitle}</span>
            </div>

            <div className="prompter-stats">
              <div className="prompter-stat-pill">
                <span className="stat-label">LINE:</span>
                <span className="stat-value">
                  {Math.min(currentLineIndex + 1, activePassage.lines.length)}/{activePassage.lines.length}
                </span>
              </div>
              <div className="prompter-stat-pill">
                <span className="stat-label">WPM:</span>
                <span className="stat-value highlight">{wpm}</span>
              </div>
              <div className="prompter-stat-pill">
                <span className="stat-label">ACCURACY:</span>
                <span className="stat-value">{accuracy}%</span>
              </div>
            </div>

            <div className="prompter-controls">
              <select
                value={selectedPassageId}
                onChange={(e) => handlePassageSelect(e.target.value)}
                className="prompter-select"
                aria-label="Select book passage"
              >
                {passages.map(p => (
                  <option key={p.id} value={p.id}>{p.title}</option>
                ))}
              </select>

              <button
                type="button"
                className="prompter-btn"
                onClick={() => setCustomModalOpen(true)}
                title="Paste custom excerpt from The Three-Body Problem"
              >
                Paste Excerpt
              </button>

              <button
                type="button"
                className="prompter-btn"
                onClick={handleRestart}
                title="Restart passage"
              >
                Restart
              </button>
            </div>
          </div>

          {/* Line Display Viewport with Fade-Away Animations */}
          <div className="prompter-viewport">
            {/* Completed Lines Fading Away */}
            {fadingLines.map(fLine => (
              <div key={fLine.id} className="prompter-line line-fading">
                {fLine.text}
              </div>
            ))}

            {/* Current Active Line */}
            {!isPassageCompleted && (
              <div className={`prompter-line line-active ${hasMistake ? 'line-has-error' : ''}`}>
                {currentLine.split('').map((char, idx) => {
                  let charState = 'char-upcoming'
                  if (idx < currentCharIndex) charState = 'char-typed'
                  else if (idx === currentCharIndex) charState = hasMistake ? 'char-current char-error' : 'char-current'

                  return (
                    <span key={idx} className={`prompter-char ${charState}`}>
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  )
                })}
              </div>
            )}

            {/* Upcoming Next Line (Ghosted preview) */}
            {!isPassageCompleted && nextLine && (
              <div className="prompter-line line-upcoming">
                {nextLine}
              </div>
            )}

            {/* Passage Completion Banner */}
            {isPassageCompleted && (
              <div className="prompter-completed-banner">
                <div className="completed-glow-icon">★</div>
                <h3 className="completed-title">Passage Completed!</h3>
                <p className="completed-subtitle">
                  You typed all {activePassage.lines.length} lines at {wpm} WPM with {accuracy}% accuracy.
                </p>
                <button type="button" className="prompter-btn btn-primary" onClick={handleRestart}>
                  Type Again
                </button>
              </div>
            )}
          </div>

          {/* Progress Indicator Line */}
          <div className="prompter-progress-track">
            <div
              className="prompter-progress-bar"
              style={{
                width: `${Math.min(100, (currentLineIndex / activePassage.lines.length) * 100)}%`
              }}
            />
          </div>
        </section>
      )}

      {/* Custom Text Modal */}
      {customModalOpen && (
        <div className="modal-backdrop" onClick={() => setCustomModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Load Custom Book Pages</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setCustomModalOpen(false)}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
            <p className="modal-description">
              Paste your favorite excerpt or pages from <em>The Three-Body Problem</em> below. It will be split line-by-line for interactive typing:
            </p>
            <textarea
              rows={8}
              value={customTextDraft}
              onChange={(e) => setCustomTextDraft(e.target.value)}
              placeholder="Paste lines of text here..."
              className="modal-textarea"
            />
            <div className="modal-footer">
              <button
                type="button"
                className="modal-btn btn-secondary"
                onClick={() => setCustomModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="modal-btn btn-primary"
                onClick={handleSaveCustomText}
                disabled={!customTextDraft.trim()}
              >
                Load & Start Typing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Full-Size 104-Key Desktop Keyboard Chassis */}
      <div className="keyboard-chassis">
        {/* 1. Main Alphanumeric & Function Keys Section */}
        <section className="keyboard-section section-main" aria-label="Main Alphanumeric Keyboard">
          {/* Function Key Row */}
          <div className="row f-row">
            {fRowGroups.map((group, gIdx) => (
              <div key={gIdx} className={`f-group f-group-${gIdx}`}>
                {group.map(key => renderKey(key))}
              </div>
            ))}
          </div>

          {/* Row 1: Numbers & Backspace */}
          <div className="row row-1">
            {mainRow1.map(key => renderKey(key))}
          </div>

          {/* Row 2: Tab, QWERTY & Backslash */}
          <div className="row row-2">
            {mainRow2.map(key => renderKey(key))}
          </div>

          {/* Row 3: CapsLock, Home Row & Enter */}
          <div className="row row-3">
            {mainRow3.map(key => renderKey(key))}
          </div>

          {/* Row 4: Left Shift, ZXCV & Right Shift */}
          <div className="row row-4">
            {mainRow4.map(key => renderKey(key))}
          </div>

          {/* Row 5: Space, Modifiers, Win, Menu */}
          <div className="row row-5">
            {mainRow5.map(key => renderKey(key))}
          </div>
        </section>

        {/* 2. Navigation & Arrow Keys Section */}
        <section className="keyboard-section section-nav" aria-label="Navigation & Arrow Keys">
          {/* Nav Row 0 (Aligns with F-keys): PrtScn, ScrLk, Pause */}
          <div className="row nav-row-0">
            {navRow0.map(key => renderKey(key))}
          </div>

          {/* Nav Row 1 (Aligns with Number row): Insert, Home, PageUp */}
          <div className="row nav-row-1">
            {navRow1.map(key => renderKey(key))}
          </div>

          {/* Nav Row 2 (Aligns with QWERTY row): Delete, End, PageDown */}
          <div className="row nav-row-2">
            {navRow2.map(key => renderKey(key))}
          </div>

          {/* Nav Row 3: Spacer */}
          <div className="nav-row-spacer" />

          {/* Nav Row 4 & 5: Inverted-T Arrow Cluster */}
          <div className="arrow-cluster">
            <div className="arrow-up-row">
              {navArrowUpRow.map(key => renderKey(key))}
            </div>
            <div className="arrow-down-row">
              {navArrowDownRow.map(key => renderKey(key))}
            </div>
          </div>
        </section>

        {/* 3. Numeric Keypad (Numpad) Section */}
        <section className="keyboard-section section-numpad" aria-label="Numeric Keypad">
          {/* Numpad Top: LED Indicator Status Plate */}
          <div className="led-indicator-plate">
            <div
              className={`led-item ${numLockActive ? 'is-active' : ''}`}
              onClick={() => setNumLockActive(prev => !prev)}
              title="Num Lock Indicator"
            >
              <span className="led-bulb" />
              <span className="led-label">NUM</span>
            </div>
            <div
              className={`led-item ${capsLockActive ? 'is-active' : ''}`}
              onClick={() => setCapsLockActive(prev => !prev)}
              title="Caps Lock Indicator"
            >
              <span className="led-bulb" />
              <span className="led-label">CAPS</span>
            </div>
            <div
              className={`led-item ${scrollLockActive ? 'is-active' : ''}`}
              onClick={() => setScrollLockActive(prev => !prev)}
              title="Scroll Lock Indicator"
            >
              <span className="led-bulb" />
              <span className="led-label">SCROLL</span>
            </div>
          </div>

          {/* Numpad Row 1: NumLock, /, *, - */}
          <div className="row numpad-top-row">
            {numpadRow1.map(key => renderKey(key))}
          </div>

          {/* Numpad Grid (Rows 2 to 5): Numbers, +, Enter, Decimal */}
          <div className="numpad-grid">
            {numpadGridKeys.map(key => {
              const gridStyle: React.CSSProperties = {
                ...(key.rowSpan ? { gridRow: `span ${key.rowSpan}` } : {}),
                ...(key.colSpan ? { gridColumn: `span ${key.colSpan}` } : {})
              }

              const isActive = activeKeys.has(key.code)
              const classList = [
                'button',
                key.extraClass || '',
                isActive ? 'active' : ''
              ].filter(Boolean).join(' ')

              return (
                <button
                  key={key.code}
                  id={`key-${key.code}`}
                  type="button"
                  style={gridStyle}
                  className={classList}
                  onPointerDown={(e) => {
                    e.preventDefault()
                    handleKeyPointerDown(key)
                  }}
                  onPointerUp={() => handleKeyPointerUp(key)}
                  onPointerLeave={() => handleKeyPointerUp(key)}
                  aria-label={key.label || key.code}
                >
                  {key.subLabel && <span className="sub-text">{key.subLabel}</span>}
                  <span className="main-text">{key.label}</span>
                </button>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
