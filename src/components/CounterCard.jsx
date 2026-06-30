import { useState } from "react";
import CounterHeader from "./CounterHeader";
import CounterDisplay from "./CounterDisplay";
import CounterControls from "./CounterControls";

export default function CounterCard() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount((prev) => prev + 1);
  }

  function handleDecrement() {
    setCount((prev) => prev - 1);
  }

  function handleReset() {
    setCount(0);
  }

  return (
    <div className="counter-card">
      <CounterHeader />
      <CounterDisplay currentCount={count} />
      <CounterControls
        currentCount={count}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onReset={handleReset}
      />
    </div>
  );
}
