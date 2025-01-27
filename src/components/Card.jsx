import React from 'react';

const Card = (props) => {
  const { title, subtitle, description, imageUrl, link, buttonText } = props;

  return (
    <div className="Card">
      <div className="CardImageContainer">
        <img src={imageUrl} alt={title} className="CardImage" />
      </div>
      <div className="CardContent">
        <h3 className="CardTitle">{title}</h3>
        <h4 className="CardSubtitle">{subtitle}</h4>
        <p className="CardDescription">{description}</p>
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="CardButton"
        >
          {buttonText}
        </a>
      </div>
    </div>
  );
};

export default Card;
