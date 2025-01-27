import React from 'react';
import Card from './Card';

// Import images from the assets folder
import brotherhood from '../assets/brotherhood.jpg';
import philanthropy from '../assets/philanthropy.jpg';
import leadership from '../assets/leadershipp.jpg';
import events from '../assets/events.jpeg';
import rush from '../assets/rush.jpeg';
import alumni from '../assets/alumni.jpg';
import travel from '../assets/travel.jpg';
import family from '../assets/family.jpg';
import wellness from '../assets/wellness.jpg';
import community from '../assets/community.jpg';

// Card data with real or “believable” links
const cardData = [
  {
    title: 'Brotherhood',
    subtitle: 'Bonding & Friendship',
    description: 'Learn how we cultivate a tight-knit brotherhood through events and shared values.',
    imageUrl: brotherhood,
    link: 'https://www.aepi.org/our-purpose/brotherhood/', // Real AEPi link
    buttonText: 'Learn More'
  },
  {
    title: 'Philanthropy',
    subtitle: 'Giving Back',
    description: 'Find out about our philanthropic initiatives and how we support our community.',
    imageUrl: philanthropy,
    link: 'https://www.aepi.org/our-purpose/philanthropy/', // Real AEPi link
    buttonText: 'Support Us'
  },
  {
    title: 'Leadership',
    subtitle: 'Building Leaders',
    description: 'Discover leadership roles and programs available through our chapter.',
    imageUrl: leadership,
    link: 'https://www.aepi.org/our-purpose/leadership/', // Real AEPi link
    buttonText: 'See Roles'
  },
  {
    title: 'Events',
    subtitle: 'Social & Educational',
    description: 'Check out our upcoming social and educational events for brothers and guests.',
    imageUrl: events,
    link: 'https://www.aepi.org/events/',
    buttonText: 'View Events'
  },
  {
    title: 'Rush AEPi',
    subtitle: 'Join Our Family',
    description: 'Interested in becoming a brother? Learn about rush and how to join!',
    imageUrl: rush,
    link: 'https://www.aepi.org/join/', // Real link
    buttonText: 'Rush Info'
  },
  {
    title: 'Alumni',
    subtitle: 'Stay Connected',
    description: 'Reconnect with our alumni network and learn how to stay in touch.',
    imageUrl: alumni,
    link: 'https://www.aepi.org/alumni/', // Real link
    buttonText: 'Get Involved'
  },
  {
    title: 'Travel',
    subtitle: 'Exploring the World',
    description: 'Opportunities to travel or connect with brothers abroad.',
    imageUrl: travel,
    link: 'https://www.expedia.com', // “Believable” external link
    buttonText: 'Explore Travel'
  },
  {
    title: 'Family',
    subtitle: 'Parents & Supporters',
    description: 'How families can support and be involved with our chapter activities.',
    imageUrl: family,
    link: 'https://www.parents.com', // Another external link
    buttonText: 'Family Info'
  },
  {
    title: 'Wellness',
    subtitle: 'Health & Well-Being',
    description: 'Mental and physical wellness resources for our brothers.',
    imageUrl: wellness,
    link: 'https://www.healthline.com', // External
    buttonText: 'Wellness Resources'
  },
  {
    title: 'Community',
    subtitle: 'Stronger Together',
    description: 'How we engage with the broader Jewish and campus communities.',
    imageUrl: community,
    link: 'https://www.volunteermatch.org', // External link
    buttonText: 'Our Community'
  },
];

const Grid = () => {
  return (
    <div className="GridContainer">
      <h2 className="GridTitle">AEPI HIGHLIGHTS</h2>
      <div className="CardGrid">
        {cardData.map((item, index) => (
          <Card
            key={index}
            title={item.title}
            subtitle={item.subtitle}
            description={item.description}
            imageUrl={item.imageUrl}
            link={item.link}
            buttonText={item.buttonText}
          />
        ))}
      </div>
    </div>
  );
};

export default Grid;
