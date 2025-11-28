import React, { useCallback, useState } from "react";
import "./App.css";

function EventButton({ onBook }) {
  console.log("Child component rendered");
  return (
    <button className="book-btn" onClick={onBook}>
      Book Event
    </button>
  );
}

export default function App() {
  const [count, setCount] = useState(0);

  // useCallback to memoize handler
  const handleBookEvent = useCallback(() => {
    console.log("Event Booked Successfully!");
  }, []);

  return (
    <div className="container">
      <h1>Event Booking Portal</h1>

      <EventButton onBook={handleBookEvent} />

      <p>Re-render Count: {count}</p>

      <button
        className="inc-btn"
        onClick={() => setCount((prev) => prev + 1)}
      >
        Re-render Parent
      </button>
    </div>
  );
}

