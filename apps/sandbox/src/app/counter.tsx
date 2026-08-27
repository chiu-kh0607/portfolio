"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <div className="counter"><output aria-live="polite">{count.toString().padStart(2, "0")}</output><div>
    <button onClick={() => setCount((value) => value - 1)} type="button" aria-label="1減らす">−</button>
    <button onClick={() => setCount((value) => value + 1)} type="button" aria-label="1増やす">＋</button>
  </div></div>;
}
