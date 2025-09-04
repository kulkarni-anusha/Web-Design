import { useState } from 'react';
import './About.css';
import react from "../../images/react.png";
import angular from "../../images/angular.png";
import css from "../../images/css.png";
import html from "../../images/html.png";
import java from "../../images/java.png";
import javascript from "../../images/javascript.png";
import mysql from "../../images/mysql.png";
import python from "../../images/python.png";
import leftArrow from "../../images/leftArrow.png";
import rightArrow from "../../images/rightArrow.png";

function About() {
  const [currentIndex, setCurrentIndex] = useState(0);
const images = [
  { src: react, alt: "React" },
  { src: angular, alt: "Angular" },
  { src: css, alt: "CSS" },
  { src: html, alt: "HTML" },
  { src: java, alt: "Java" },
  { src: javascript, alt: "JavaScript" },
  { src: mysql, alt: "MySQL" },
  { src: python, alt: "Python" }
];

const nextSlide = () => {
  setCurrentIndex((prevIndex) => 
    prevIndex === images.length - 1 ? 0 : prevIndex + 1
  );
};

const prevSlide = () => {
  setCurrentIndex((prevIndex) => 
    prevIndex === 0 ? images.length - 1 : prevIndex - 1
  );
};

  return (
    <main className="about-page" role="main" aria-label="About page content">
      <div className="about-description" role="region" aria-labelledby="about-heading">
        <h2 id="about-heading">About Me</h2>
        <p>I have a deep passion for developing user-friendly digital experiences as a Front-End Developer. Armed with a strong foundation in web development,
          I excel in crafting visually engaging and responsive applications, focusing on creating intuitive interfaces using HTML, CSS, JavaScript, and ReactJs.
          I'm driven to bridge the gap between technical expertise and delivering genuine value to users. My sights are set on the dynamic field of Product Management,
          where innovation and strategic thinking take center stage. I'm captivated by the prospect of shaping products that not only function beautifully but also bring
          real benefits to users.</p>

        <p>My experience in front-end development gives me a unique perspective on user experience, a perspective I believe is invaluable in product management.
          I'm dedicated to acquiring the skills necessary for this transition. I aim to combine my technical acumen with my passion for market research, understanding user
          needs, and leading projects to contribute to the development of exceptional digital products.</p>

        <p>My journey in technology has been driven by a deep fascination with how digital solutions can transform user experiences. Through my academic pursuits and
          hands-on projects, I've developed a strong foundation in front-end development and UI/UX design principles. I'm particularly interested in creating accessible
          and inclusive digital experiences that cater to diverse user needs.</p>

        <p>Outside of coding, I enjoy exploring new design trends, participating in hackathons, and collaborating with cross-functional teams to bring innovative ideas
          to life. This multifaceted approach to technology and design fuels my ambition to make a significant impact in the field of product management, where I can leverage
          my technical skills and creative problem-solving abilities to drive innovation and user satisfaction.</p>
      </div>

      <div className="highlights-section" role="region" aria-labelledby="research-heading">
        <h2 id="research-heading">Research Papers</h2>
        <div className="cards-container" role="list" aria-label="Research papers">
          <div className="highlight-card" role="listitem">
            <h3>Recruitment Chatbot</h3>
            <p>International Research Journal of Engineering and Technology (IRJET), Volume 5, Issue 8</p>
          </div>
          <div className="highlight-card" role="listitem">
            <h3>Cyber Patrol - A Cyber Bullying Solution</h3>
            <p>International Journal of Computer Sciences and Engineering (IJCSE), Volume 7, Special Issue 18</p>
          </div>
        </div>
      </div>

      <div className="skills-section" role="region" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Skills</h2>
        <div className="cards-container">
          <div className="highlight-card">
            <h3>Technical Skills</h3>
            <p>Tools: IntelliJ IDEA, Visual Studio, Spring Boot Suite, Postman, Android Studio, PyCharm, AWS, GCP, Canva, Figma, TensorFlow PyTorch</p>
          </div>
          <div className="highlight-card">
            <h3>Soft Skills</h3>
            <p>Problem Solving, Creative, Willingness to Learn, Adaptability, Highly Driven, Effective Communication</p>
          </div>
        </div>
      </div>

      <div className="programming-languages" role="region" aria-labelledby="languages-heading">
  <h2 id="languages-heading">Programming Languages</h2>
  <div className="carousel">
    <button className="arrow left" onClick={prevSlide}>
      <img src={leftArrow} alt="Previous" />
    </button>
    
    <div className="carousel-content">
      <div className="slide prev">
        <img 
          src={images[(currentIndex - 1 + images.length) % images.length].src} 
          alt={images[(currentIndex - 1 + images.length) % images.length].alt} 
        />
      </div>
      <div className="slide current">
        <img 
          src={images[currentIndex].src} 
          alt={images[currentIndex].alt} 
        />
      </div>
      <div className="slide next">
        <img 
          src={images[(currentIndex + 1) % images.length].src} 
          alt={images[(currentIndex + 1) % images.length].alt} 
        />
      </div>
    </div>

    <button className="arrow right" onClick={nextSlide}>
      <img src={rightArrow} alt="Next" />
    </button>
  </div>
</div>
    </main>
  );
}

export default About;