// Modal.jsx
import Button from './Button';
import { useState, useRef, useEffect } from 'react';
import './Modal.css';

export default function Modal({ isOpen, onClose }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <dialog 
      ref={dialogRef} 
      className="modal"
      onClose={onClose}
    >
      <h2>Subscribe to Our Newsletter</h2>
      <form onSubmit={handleSubmit} method="dialog">
        <input 
          type="email" 
          placeholder="Enter your email" 
          required 
        />
        <div className="modal-buttons">
          <Button type="submit" visual="link">
            Subscribe
          </Button>
          <Button type="button" visual="button" onClick={onClose}>
            Close
          </Button>
        </div>
        {formSubmitted && 
          <p className="subscription-message">
            Thanks for subscribing!
          </p>
        }
      </form>
    </dialog>
  );
}