import './Planner.css';
import Button from './Button';
import { useState, useEffect } from 'react';

export default function Panel({ title, content, image, alt, PageChange }) {
  const [buttonClicked, setButtonClicked] = useState(false);

  const handleButtonClick = (e) => {
    e.preventDefault();
    setButtonClicked(true);
    PageChange('destination-details', title); 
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
    <div className="panel">
      <div className="panel-content">
        <div className="panel-text">
          <h3>{title}</h3>
          <p>{content}</p>
          <div className="panel-button">
            <Button 
              type="button"
              visual="button"
              onClick={handleButtonClick}
            >
              Search
            </Button>
            {buttonClicked && 
              <div className="panel-click-message">Button is clicked!</div>
            }
          </div>
        </div>
        <div className="panel-image">
          <img src={image} alt={alt} />
        </div>
      </div>
    </div>
  );
}