import React from 'react';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Header.css';

const Header = () => (
  <div className="app__header app__wrapper section__padding" id="home">
    <div className="app__wrapper_info">
      <SubHeading title="Savourez l’exception" />

      <h1 className="app__header-h1">
        Where Taste Meets Elegance
      </h1>

      <p className="p__opensans" style={{ margin: '2rem 0' }}>
        Step into Opulent — where every dish is a masterpiece, crafted with precision and passion.
        Experience a harmony of flavors, refined ambiance, and timeless sophistication designed
        to indulge your senses.
      </p>

      <button type="button" className="custom__button">
        Explore Menu
      </button>
    </div>

    <div className="app__wrapper_img">
      <img src={images.welcome} alt="header_img" />
    </div>
  </div>
);

export default Header;
