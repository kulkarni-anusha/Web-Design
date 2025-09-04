import Card from './Card';
import './Destination.css';
import card1 from "./images/card1.jpg"
import card2 from "./images/card2.jpg"
import card3 from "./images/card3.jpg"
import card4 from "./images/card4.jpg"
import card5 from "./images/card5.jpg"
import card6 from "./images/card6.jpg"
import card7 from "./images/card7.jpg"
import card8 from "./images/card8.jpg"

export default function Destination({ setCurrentPage }) {
  const handlePageChange = (page, title) => {
    setCurrentPage(page);
  };

  const destination = [
    {
      title: 'Paris, France',
      description: 'The City of Light beckons with iconic landmarks like the Eiffel Tower, world-class cuisine, and charming cafés. Experience art at the Louvre and stroll through historic neighborhoods.',
      image: card1,
      alt: 'Illuminated bridge Seine River night'
    },
    {
      title: 'New York City, USA',
      description: 'The city that never sleeps offers Broadway shows, Central Park, world-famous museums, and diverse neighborhoods waiting to be explored.',
      image: card2,
      alt: 'Manhattan skyline sunset view'
    },
    {
      title: 'Bali, Indonesia',
      description: 'Paradise found with pristine beaches, lush rice terraces, ancient temples, and vibrant cultural experiences.',
      image: card3,
      alt: 'Floating temple peaceful lake view'
    },
    {
      title: 'Rome, Italy',
      description: 'Eternal city of history, art, and cuisine. Visit the Colosseum, Vatican City, and indulge in authentic Italian pasta and gelato.',
      image: card4,
      alt: 'Vatican Square aerial panorama'
    },
    {
      title: 'Dubai, UAE',
      description: 'Ultra-modern architecture meets Arabian culture. Experience luxury shopping, desert safaris, and the world\'s tallest building.',
      image: card5,
      alt: 'Modern skyscrapers desert sunset'
    },
    {
      title: 'Santorini, Greece',
      description: 'Stunning white-washed buildings, blue domes, spectacular sunsets, and crystal-clear Mediterranean waters.',
      image: card6,
      alt: 'White buildings blue Mediterranean'
    },
    {
      title: 'Machu Picchu, Peru',
      description: 'Ancient Incan citadel set high in the Andes Mountains. A UNESCO World Heritage site offering breathtaking views and rich history.',
      image: card7,
      alt: 'Ancient ruins mountain mist'
    },
    {
      title: 'Sydney, Australia',
      description: 'Iconic Opera House, beautiful harbors, stunning beaches, and vibrant culture in the land down under.',
      image: card8,
      alt: 'Harbor bridge opera house'
    },
  ];

  return (
    <div className="destination">
      <h2>Popular Destinations</h2>
      <div className="card-container">
        {destination.map((dest, index) => (
          <Card
            key={index}
            title={dest.title}
            text={dest.description}
            path={dest.image}
            alt={dest.alt}
            showButton={index === 0}
            setCurrentPage={setCurrentPage}
            PageChange={handlePageChange}
          />
        ))}
      </div>
    </div>
  );
}