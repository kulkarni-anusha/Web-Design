import Panel from './Panel';
import './Planner.css';
import panel1 from "./images/panel1.jpg"
import panel2 from "./images/panel2.jpg"
import panel3 from "./images/panel3.jpg"
import panel4 from "./images/panel4.jpg"
import panel5 from "./images/panel5.jpg"
import panel6 from "./images/panel6.jpg"

export default function Planner() {
  return (
    <div className="planner">
      <h2>Essential Travel Services</h2>
      
      <Panel 
        title="Flight Bookings" 
        content="Compare flights across major airlines, find the best deals, and book with confidence.
         Our advanced search engine scans hundreds of airlines to bring you the most competitive prices. 
         Features include price alerts, flexible date search, seat selection, and real-time flight status updates. 
         Save on both domestic and international flights with our price comparison tool. Enjoy exclusive discounts on 
         business and first-class tickets."
        image={panel1}
        alt="American Airlines planes on tarmac"
      />
      
      <Panel 
        title="Hotel Reservations" 
        content="Browse thousands of hotels, resorts, and vacation rentals worldwide. Filter by amenities, price, and 
        guest ratings to find your perfect stay. Get exclusive deals on luxury hotels, boutique stays, and budget-friendly options. 
        Free cancellation available on most bookings. Our detailed property descriptions, high-quality photos, and virtual tours
         help you make informed decisions. Benefit from our price match guarantee and last-minute deals."
        image={panel2}
        alt="Luxury resort at sunset palms"
      />
      
      <Panel 
        title="Restaurant Discovery" 
        content="Explore local dining options from fine dining to hidden gems. Read authentic reviews, view menus and prices, 
        and make instant reservations. Filter by cuisine type, dietary restrictions, and price range. Special features include 
        popular local dishes and chef recommendations. Our platform offers virtual food tours, cooking class bookings,
         and exclusive dining experiences. Get insider tips on seasonal specialties and food festivals."
        image={panel3}
        alt="Modern upscale restaurant interior"
      />
      
      <Panel 
        title="Car Rentals" 
        content="Find the perfect rental car from economy to luxury vehicles. Compare rates from top rental companies, 
        choose pickup/drop-off locations, and add insurance coverage. Special deals available for weekly rentals and 
        one-way trips. Our service includes a wide range of vehicle types, including electric and hybrid options for 
        eco-conscious travelers. Benefit from our loyalty program for frequent renters."
        image={panel4}
        alt="White SUV parked outdoors"
      />

      <Panel 
        title="Travel Insurance" 
        content="Protect your trip with comprehensive travel insurance. Coverage includes flight cancellations, medical emergencies, 
        lost baggage, and travel delays. Choose from various plans to match your travel needs and budget. Our policies offer COVID-19
         coverage, adventure sports protection, and options for pre-existing medical conditions.
         Special features include multi-trip annual plans for frequent travelers and add-ons like rental 
         car coverage."
        image={panel5}
        alt="Hands signing insurance documents"
      />

      <Panel 
        title="Local Transportation" 
        content="Navigate your destination like a local. Access information about public transport, book airport transfers, 
        and find reliable taxi services. Includes maps, route planners, and fare estimates for buses, trains, and metros. 
        Our app provides real-time updates on schedules and delays. Discover bike-sharing programs and walking tours for 
        eco-friendly exploration. Book private drivers or join ridesharing services for convenient travel."
        image={panel6}
        alt="Red double-decker tourist bus"
      />
    </div>
  );
}