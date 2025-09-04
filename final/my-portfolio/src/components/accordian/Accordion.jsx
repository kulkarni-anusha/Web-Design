import { useState } from "react";
import "./Accordion.css";
import downArrow from '../../images/downArrow.png';
import upArrow from '../../images/upArrow.png';

function AccordionItem({ title, content, index }) {
  const [isOpen, setIsOpen] = useState(index === 0);
  const accordionId = `accordion-${index}`;
  const contentId = `accordion-content-${index}`;

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className="accordion-item"
      role="presentation"
    >
      <div
        className="accordion-header"
        onClick={toggleAccordion}
        role="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        id={accordionId}
        tabIndex={0}
        onKeyPress={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            toggleAccordion();
          }
        }}
      >
        <div className="accordion-title">{title}</div>
        <img
          src={isOpen ? upArrow : downArrow}
          alt={isOpen ? "Collapse section" : "Expand section"}
          className="accordion-arrow"
          aria-hidden="true"
        />
      </div>
      {isOpen && (
        <div
          className="accordion-content"
          id={contentId}
          role="region"
          aria-labelledby={accordionId}
        >
          {content}
        </div>
      )}
    </div>
  );
}

function Accordion({ items }) {
  return (
    <div
      className="accordion"
      role="presentation"
    >
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          index={index}
        />
      ))}
    </div>
  );
}

export default Accordion;