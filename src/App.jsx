import React from 'react';
import './App.css';
import Grid from './components/Grid';
import aepiHero from './assets/aepi.jpeg'; // AEPI hero image

const App = () => {
  return (
    <div className="App">
      {/* Hero Image at the Top */}
      <div className="HeroContainer">
        <img src={aepiHero} alt="AEPi" className="HeroImage" />
      </div>

      {/* Main Title & Intro */}
      <h1 className="MainTitle">James Levi Z23677798</h1>
      <h1 className="MainTitle">ALPHA EPSILON PI AT FLORIDA ATLANTIC</h1>
      <h2 className="SubTitle">Welcome! Please use these resources to learn more about our fraternity</h2>
      <p className="IntroText">
        Alpha Epsilon Pi (AEPi) is the world’s Jewish college fraternity, operating chapters on more than
        150 college campuses in four countries. Founded in 1913, AEPi has more than 100,000 living alumni.
        The fraternity’s mission—developing the future leaders of the Jewish communities—is demonstrated every
        day through acts of brotherhood, Tzedakah, social awareness, and support for Jewish communities and Israel.
      </p>

      {/* Grid of Cards */}
      <Grid />
    </div>
  );
};

export default App;
