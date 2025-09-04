import './Header.css';
import logo from "./images/logo.png"
import Button from './Button';
import { useState } from 'react';

function Header({ setCurrentPage }) {
    const [homeClicked, setHomeClicked] = useState(false);
    const [destinationClicked, setDestinationClicked] = useState(false);
    const [plannerClicked, setPlannerClicked] = useState(false);

    const handleHomeClick = () => {
        setCurrentPage('home');
        setHomeClicked(true);
        setTimeout(() => setHomeClicked(false), 1000);
    };

    const handleDestinationClick = () => {
        setCurrentPage('destination');
        setDestinationClicked(true);
        setTimeout(() => setDestinationClicked(false), 1000);
    };

    const handlePlannerClick = () => {
        setCurrentPage('planner');
        setPlannerClicked(true);
        setTimeout(() => setPlannerClicked(false), 1000);
    };

    return (
        <header className="header">
            <div className="header-logo-title">
                <img src={logo} alt="White airplane logo green background" className="header-logo" />
                <h1 className="header-title">PlanMyTrip</h1>
            </div>
            <nav className="header-nav">
                <div className="nav-item">
                    <Button 
                        onClick={handleHomeClick} 
                        visual="link"
                        type="button"
                    >
                        Home
                    </Button>
                    {homeClicked && 
                        <div className="click-message">Button clicked!</div>
                    }
                </div>
                <div className="nav-item">
                    <Button 
                        onClick={handleDestinationClick} 
                        visual="link"
                        type="button"
                    >
                        Destinations
                    </Button>
                    {destinationClicked && 
                        <div className="click-message">Button clicked!</div>
                    }
                </div>
                <div className="nav-item">
                    <Button 
                        type="button"
                        visual="link"
                        onClick={handlePlannerClick}
                    >
                        Trip Planner
                    </Button>
                    {plannerClicked && 
                        <div className="click-message">Button clicked!</div>
                    }
                </div>
            </nav>
        </header>
    );
}

export default Header;