import { useState } from 'react';
import Card from '../card/Card';
import card1 from "../../images/card1.png"
import card2 from "../../images/card2.png"
import card3 from "../../images/card3.png"
import card4 from "../../images/card4.png"
import card5 from "../../images/card5.png"
import card6 from "../../images/card6.png"
import '../../App.css';
import '../../main.css';
import "../home/Home.css";
import Profile from "../profile/Profile"

function Home({ pageChange }) {
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('all');

  const cards = [
    {
      title: "nuGPT",
      path: card1,
      alt: "nuGPT logo featuring white text on a black circular background with a paw print designs",
      showButton: true,
      category: ['LLM', 'web development'],
      date: 'last6'
    },
    {
      title: "Woof! Pet care App",
      alt: "Grid display of 10 iPhone screens showing various interfaces of the Woof! Pet care App, including pet profiles, messaging, and navigation features",
      path: card2,
      showButton: true,
      category: ['product design'],
      date: 'last3'
    },
    {
      title: "Amazon Social",
      alt: "Amazon Social project layout showing a logo, phone mockup, and process flow diagram with icons for app, sketch & decide, prototype, and test phases",
      path: card3,
      showButton: true,
      category: ['product design'],
      date: 'last3'
    },
    {
      title: "Water Potability",
      alt: "Water Potability research visualization showing a bar graph comparing different water analysis metrics with accompanying code snippets",
      path: card4,
      showButton: true,
      category: ['machine learning'],
      date: 'older'
    },
    {
      title: "Image Management Tool",
      alt: "Image Management Tool interface displaying a row of dog photos with conversion options and dropdown menus in a desktop application window",
      path: card5,
      showButton: true,
      category: ['javafx'],
      date: 'older'
    },
    {
      title: "Fine Tuning LLM",
      alt: "Text document showing a structured outline for Fine Tuning LLM with multiple bullet points and implementation steps",
      path: card6,
      showButton: true,
      category: ['LLM'],
      date: 'last6'
    },
  ];

  const filteredCards = cards.filter(card => {
    if (filterCategory === 'all') return true;
    return card.category.includes(filterCategory);
  }).filter(card => {
    if (sortBy === 'all') return true;
    if (sortBy === 'last3') return card.date === 'last3';
    if (sortBy === 'last6') return card.date === 'last3' || card.date === 'last6';
    return true;
  });

  return (
    <main
      className="main"
      role="main"
      aria-label="Homepage content"
    >
      <div
        className="header-container"
        role="banner"
      >
        <Profile />
      </div>

      <section
        className="education-section"
        role="region"
        aria-labelledby="education-heading"
      >
        <h2 id="education-heading" className="section-title">Education</h2>
        <div
          className="education-cards"
          role="list"
          aria-label="Education history"
        >
          <div
            className="education-card"
            role="listitem"
            aria-label="Current education"
          >
            <h3>Northeastern University, San Jose, CA</h3>
            <p className="year">Sep 2023 - May 2025</p>
            <p className="degree">Master of Science in Information Systems</p>
          </div>

          <div
            className="education-card"
            role="listitem"
            aria-label="Previous education"
          >
            <h3>REVA University, Bangalore, India</h3>
            <p className="year">2015 - 2019</p>
            <p className="degree">BTech in Computer Science</p>
          </div>
        </div>
      </section>

      <section
        className="projects-section"
        role="region"
        aria-labelledby="projects-heading"
      >
        <h2 id="projects-heading" className="section-title">Projects Overview</h2>
        <div
          className="filter-sort-container"
          role="group"
          aria-label="Project filters"
        >
          <div className="filter-group">
            <label
              htmlFor="filter"
              aria-label="Filter projects by category"
            >
              Filter Category:
            </label>
            <select
              id="filter"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              aria-label="Select project category"
            >
              <option value="all">All</option>
              <option value="LLM">LLM</option>
              <option value="web development">Web Development</option>
              <option value="product design">Product Design</option>
              <option value="machine learning">Machine Learning</option>
              <option value="javafx">JavaFX</option>
            </select>
          </div>

          <div className="filter-group">
            <label
              htmlFor="sort"
              aria-label="Sort projects by time period"
            >
              Sort By:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Select time period"
            >
              <option value="all">All</option>
              <option value="last3">Last 3 Months</option>
              <option value="last6">Last 6 Months</option>
            </select>
          </div>
        </div>

        <div
          className="cards"
          role="list"
          aria-label="Project cards"
        >
          {filteredCards.map((item, index) => (
            <Card
              key={index}
              title={item.title}
              path={item.path}
              alt={item.alt}
              pageChange={pageChange}
              showButton={item.showButton}
              aria-label={`Project: ${item.title}`}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;