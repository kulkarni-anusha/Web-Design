import './Card.css';
import Button from './Button';
import { useState, useEffect } from 'react';

function Card({ title, path, text, alt, showButton, setCurrentPage, PageChange }) {
  const [buttonClicked, setButtonClicked] = useState(false);

  const handleDetailsClick = (e) => {
    e.preventDefault();
    setButtonClicked(true);
    PageChange('destination', title);
  };

  const handleBookNowClick = (e) => {
    e.preventDefault();
    setCurrentPage('planner');
  };

  useEffect(() => {
    let timer;
    if (buttonClicked) {
      timer = setTimeout(() => {
        setButtonClicked(false);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [buttonClicked]);

  return (
    <div className="card">
      <h3>{title}</h3>
      <img src={path} alt={alt} className="card__image" />
      <p className="card-text">{text}</p>
      <div className="card-button-wrapper">
        <Button
          type="button"
          visual="button"
          onClick={handleDetailsClick}
        >
          View Details
        </Button>
        {showButton && (
          <Button
            type="button"
            visual="link"
            onClick={handleBookNowClick}
          >
            Book Now
          </Button>
        )}
        {buttonClicked &&
          <div className="card-click-message">Navigating to {title}...</div>
        }
      </div>
    </div>
  );
}

export default Card;