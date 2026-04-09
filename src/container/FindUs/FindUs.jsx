import React from 'react';

import { SubHeading } from '../../components';
import { images } from '../../constants';

const FindUs = () => (
  <div className="app__bg app__wrapper section__padding" id="contact">
    <div className="app__wrapper_info">

      <SubHeading title="Contactez-nous" />

      <h1
        className="headtext__cormorant"
        style={{ marginBottom: '3rem' }}
      >
        Visit Opulent
      </h1>

      <div className="app__wrapper-content">
        <p className="p__opensans">
          Lane Ends Bungalow, Whatcroft Hall Lane, Rudheath, CW9 75G
        </p>

        <p
          className="p__cormorant"
          style={{ color: '#C9A96E', margin: '2rem 0' }}
        >
          Opening Hours
        </p>

        <p className="p__opensans">
          Monday – Friday: 10:00 AM – 2:00 AM
        </p>
        <p className="p__opensans">
          Saturday – Sunday: 10:00 AM – 3:00 AM
        </p>
      </div>

      <button
        type="button"
        className="custom__button"
        style={{ marginTop: '2rem' }}
      >
        Reserve a Table
      </button>
    </div>

    <div className="app__wrapper_img">
      <img src={images.findus} alt="find_us" />
    </div>
  </div>
);

export default FindUs;
