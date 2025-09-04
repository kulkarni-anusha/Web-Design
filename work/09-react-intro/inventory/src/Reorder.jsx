import React from 'react';
import './Reorder.css';

function Reorder({ onReorder }) {
  return (
    <div className="reorder">
      <button 
        onClick={onReorder} 
        className="reorder-button"
        aria-label="Reorder inventory to 5 items"
      >
        Reorder
      </button>
    </div>
  );
}

export default Reorder;