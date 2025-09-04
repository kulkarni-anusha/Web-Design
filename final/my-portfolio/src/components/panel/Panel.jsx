import "./Panel.css";

function Panel({ title, path, alt, company, dateRange, responsibilities }) {
  return (
    <div
      className="panel-item"
      role="article"
      aria-labelledby="panel-title panel-company"
    >
      <img
        src={path}
        alt={alt}
        aria-label={`Image for ${title} position`}
      />
      <h3
        id="panel-title"
        aria-label={`Role: ${title}`}
      >
        {title}
      </h3>
      <h4
        id="panel-company"
        aria-label={`Company: ${company}`}
      >
        {company}
      </h4>
      <p
        aria-label={`Duration: ${dateRange}`}
      >
        {dateRange}
      </p>
      <ul
        role="list"
        aria-label={`Responsibilities at ${company}`}
      >
        {responsibilities.map((responsibility, index) => (
          <li
            key={index}
            role="listitem"
            aria-label={`Responsibility ${index + 1}`}
          >
            {responsibility}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Panel;