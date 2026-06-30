export default function CounterControls({
  currentCount,
  onIncrement,
  onDecrement,
  onReset,
}) {
  return (
    <>
      <button onClick={onIncrement}>Increment</button>
      <button onClick={onDecrement} disabled={currentCount === 0}>
        Decrement
      </button>
      <button onClick={onReset} disabled={currentCount === 0}>
        Reset
      </button>
    </>
  );
}
