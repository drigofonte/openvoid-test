import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(c => c + 1)
  const decrement = () => setCount(c => c - 1)
  const reset = () => setCount(0)

  const countColor = count > 0 ? '#4ade80' : count < 0 ? '#f87171' : '#e2e8f0'

  return (
    <div className="container">
      <h1 className="title">Counter</h1>
      <div className="card">
        <div className="count" style={{ color: countColor }}>
          {count}
        </div>
        <div className="buttons">
          <button className="btn btn-decrement" onClick={decrement}>−</button>
          <button className="btn btn-reset" onClick={reset}>Reset</button>
          <button className="btn btn-increment" onClick={increment}>+</button>
        </div>
      </div>
    </div>
  )
}

export default App
