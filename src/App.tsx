import { useEffect, useState } from "react"
import { row1, row2, row3, row4, row5 } from "./rowButtons"

function App() {
  const [active, setActive] = useState<string[]>([])
  const specialKeys = ['ControlLeft', 'ControlRight', 'MetaLeft', 'MetaRight', 'Space', 'Tab', 'AltLeft', 'AltRight']

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (specialKeys.includes(e.code)) { e.preventDefault() }
      setActive((prev) => [...prev, e.code])
    }
    function handleKeyUp(e: KeyboardEvent) {
      setActive(prev => prev.filter(prev => prev !== e.code))
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  })

  function checkkey(key: string) {
    if (active.includes(key)) return 'active'
    else return ''
  }

  const rows = [row1, row2, row3, row4, row5]

  return (
    <div className="keyboard-container" >
      {rows.map((row, i) => (
        <div key={i} className="row" >

          {row.map((key, i) => (
            <span key={i} className={`button ${checkkey(key[0])} ${key[3]}`}>
              {key[1]}
            </span>
          ))}

        </div>
      ))}
    </div>
  )
}

export default App
