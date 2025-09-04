import './Card.css';

function Card({ title, path, alt, text, pageChange, showButton }) {
    const handleButtonClick = () => {
        pageChange('Projects');
    };

    return (
        <main
            className="card"
            role="article"
            aria-labelledby="card-title"
        >
            <h3
                id="card-title"
                aria-label={title}
            >
                {title}
            </h3>
            <img
                src={path}
                alt={alt}
                aria-describedby="card-description"
            />
            <p id="card-description">{text}</p>
            {showButton && (
                <button
                    className="card-link"
                    onClick={handleButtonClick}
                    aria-label={`Read more about ${title}`}
                    role="button"
                >
                    Read More
                </button>
            )}
        </main>
    );
}

export default Card;