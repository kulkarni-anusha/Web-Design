import React, { useState } from 'react';
import './App.css';
import Reorder from './Reorder';

function App() {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const decreaseCount = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const handleReorder = () => {
    setCount(5);
  };

  return (
    <main className="app">
      <section className="inventory-section" aria-label="Inventory Management">
        <div className="inventory-container">
          <h2>Inventory Count: {count}</h2>
          <div className="controls">
            <button 
              onClick={decreaseCount} 
              disabled={count === 0}
              aria-label="Decrease inventory"
            >
              -
            </button>
            <button 
              onClick={increaseCount}
              aria-label="Increase inventory"
            >
              +
            </button>
            {count === 0 && <Reorder onReorder={handleReorder} />}
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;