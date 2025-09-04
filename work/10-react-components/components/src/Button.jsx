import { useState } from 'react';
import './Button.css';

export default function Button({ children, onClick, type = "button", visual = "button" }) {
  const handleClick = (e) => {
    onClick && onClick(e);
  };

  return (
    <button 
      className={`btn btn-${visual}`} 
      type={type} 
      onClick={handleClick}
    >
      {children}
    </button>
  );
}