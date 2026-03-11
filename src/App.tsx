import { row1 } from "./rowButtons"

function App() {
  function handleKeyDown(e: KeyboardEvent) {
    console.log(e.code)
  }


  window.addEventListener('keydown', handleKeyDown)
  return (
    <>
      <div>
        {row1.map((key, i) => (
          <div key={i}>{key[1]}</div>
        ))}
      </div>
    </>
  )
}

export default App
