import Button from './Button';
import { useState } from 'react';
import './Home.css';

export default function Home({ openModal }) {
  const [subscriberCount, setSubscriberCount] = useState(0);

  const handleSubscribe = () => {
    setSubscriberCount(prevCount => prevCount + 1);
    openModal();
  };

  return (
    <div className="home">
      <h1>Welcome to PlanMyTrip</h1>
      <p className="tagline">Your one-stop solution for planning amazing trips!</p>
      
      <section className="home-section">
        <h2>Why Choose PlanMyTrip?</h2>
        <p>At PlanMyTrip, we believe that every journey is an opportunity for discovery and growth. Our platform is designed to help you create unforgettable travel experiences tailored to your preferences and interests. With over a decade of expertise in travel planning and a passionate team of globe-trotters, we ensure that every trip you plan with us becomes a cherished memory. Our cutting-edge technology and personalized approach set us apart from traditional travel platforms.</p>
      </section>

      <section className="home-section">
        <h2>Our Services</h2>
        <p>Whether you're dreaming of a relaxing beach getaway, an adventurous mountain expedition, or a cultural city tour, we've got you covered. Our extensive database of destinations, coupled with expert travel tips and personalized recommendations, ensures that your trip is nothing short of extraordinary. From flight bookings to local experiences, we handle every aspect of your journey.</p>
        <ul className="services-list">
          <li>Customized itinerary planning based on your interests and schedule</li>
          <li>Best deals on flights, hotels, and vacation packages</li>
          <li>Local tour guides and authentic cultural experiences</li>
          <li>24/7 travel support and emergency assistance</li>
          <li>Exclusive access to hidden gems and off-the-beaten-path destinations</li>
        </ul>
      </section>

      <section className="home-section">
        <h2>Personalized Travel Experience</h2>
        <p>Every traveler is unique, and so should be their journey. Our advanced travel planning tools take into account your preferences, budget, and travel style to create customized itineraries. We provide detailed information about accommodations, local transportation, must-visit attractions, and hidden gems that match your interests.</p>
        <p>Our AI-powered recommendation system learns from your preferences to suggest destinations and activities that align perfectly with your travel style. Whether you're a foodie looking for culinary adventures, a history buff seeking ancient ruins, or an adventure seeker chasing thrills, we'll craft the perfect itinerary for you.</p>
      </section>

      <section className="home-section">
        <h2>Expert Travel Support</h2>
        <p>Travel with confidence knowing that our expert team is here to support you every step of the way. From pre-trip planning to on-the-ground assistance, we ensure a smooth and hassle-free travel experience. Our local partnerships in destinations worldwide allow us to offer you authentic experiences and exclusive deals.</p>
        <p>Our support includes:</p>
        <ul className="support-list">
          <li>Pre-trip consultation and planning assistance</li>
          <li>Real-time flight and hotel booking support</li>
          <li>Local emergency contacts in every destination</li>
          <li>Weather updates and travel advisory notifications</li>
          <li>Post-trip feedback and travel memory preservation</li>
        </ul>
      </section>

      <section className="home-section">
        <h2>Sustainable Travel</h2>
        <p>We are committed to promoting responsible tourism. Our travel recommendations include eco-friendly options and community-based tourism initiatives. By choosing PlanMyTrip, you're not just planning a vacation; you're contributing to sustainable travel practices that benefit local communities and preserve destinations for future generations.</p>
        <p>Our sustainable initiatives include:</p>
        <ul className="sustainable-list">
          <li>Carbon offset programs for flights</li>
          <li>Partnerships with eco-friendly accommodations</li>
          <li>Support for local conservation projects</li>
          <li>Cultural preservation initiatives</li>
          <li>Responsible wildlife tourism practices</li>
        </ul>
      </section>

      <section className="home-section">
        <h2>Travel Insurance & Safety</h2>
        <p>Your safety is our top priority. We offer comprehensive travel insurance packages and provide up-to-date safety information for all destinations. Our partnerships with leading insurance providers ensure you're protected against any unforeseen circumstances.</p>
        <ul className="safety-list">
          <li>Comprehensive travel insurance options</li>
          <li>Real-time safety alerts and updates</li>
          <li>Emergency medical assistance coverage</li>
          <li>Trip cancellation protection</li>
          <li>Lost baggage and travel delay coverage</li>
        </ul>
      </section>

      <section className="cta-section">
        <h2>Start Your Journey Today</h2>
        <p>Join thousands of satisfied travelers who have discovered their perfect destinations through PlanMyTrip. Subscribe to our newsletter for expert travel tips, exclusive deals, and inspiring destination guides delivered straight to your inbox.</p>
       
        <Button onClick={handleSubscribe} visual="link">Subscribe to Newsletter</Button>
        {subscriberCount > 0 && <p>Subscribers: {subscriberCount}</p>}
      </section>
    </div>
  );
}