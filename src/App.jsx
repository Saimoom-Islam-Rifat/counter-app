import { useState } from "react"
import "./App.css"

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="container">
      <div className="counter-card">
      <header>
        <h1 className="title">My counter app</h1>
      </header>
      <p>Count: {count}</p>
      <select name="" id="">jkj</select>
      <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
      <button onClick={() => setCount(prev => prev - 1)} disabled={count == 0}>Decrement</button>
      <button onClick={() => setCount(0)} disabled={count == 0}>Reset</button>
      </div>
    </main>
  )
}