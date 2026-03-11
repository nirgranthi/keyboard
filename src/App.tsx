import { useEffect } from "react"
import { row1, row2, row3, row4, row5 } from "./rowButtons"

function App() {

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      console.log(e.code)
    }

    window.addEventListener('keydown', handleKeyDown)

    return (
      window.removeEventListener('keydown', handleKeyDown)
    )
  }, [])

  const rows = [row1, row2, row3, row4, row5]

  return (
    <div className="keyboard-container" >
      {rows.map((row, i) => (
        <div key={i} className="row" >

          {row.map((key, i) => (
            <span key={i} className={`button ${key[3]}`}>
              {key[1]}
            </span>
          ))}
          
        </div>
      ))}
    </div>
  )
}

export default App
