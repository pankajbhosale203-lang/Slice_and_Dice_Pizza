import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <button onClick={() => { setCount(count + 1) }}>Increse</button>
      <br />
      <br />
      <button onClick={() => { setCount(count - 1) }}>Decrese</button>
      <p>Count: {count}</p>
    </>
  )
}

export default App
