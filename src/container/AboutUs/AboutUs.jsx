import React from 'react';

import { images } from '../../constants';
import './AboutUs.css';

const AboutUs = () => (
  <div className="app__aboutus app__bg flex__center section__padding" id="about">
    <div className="app__aboutus-overlay flex__center">
      <img src={images.G} alt="G_overlay" />
    </div>

    <div className="app__aboutus-content flex__center">
      <div className="app__aboutus-content_about">
        <h1 className="headtext__cormorant">About Opulent</h1>
        <img src={images.spoon} alt="about_spoon" className="spoon__img" />
        <p className="p__opensans">
          At Opulent, we believe dining is more than a meal — it is an experience of elegance, indulgence, and timeless taste.
          Inspired by the art of fine cuisine, we bring together exquisite flavors, refined ambiance, and impeccable service
          to create moments that linger long after the last bite.
        </p>
        <button type="button" className="custom__button">Discover More</button>
      </div>

      <div className="app__aboutus-content_knife flex__center">
        <img src={images.knife} alt="about_knife" />
      </div>

      <div className="app__aboutus-content_history">
        <h1 className="headtext__cormorant">Our Philosophy</h1>
        <img src={images.spoon} alt="about_spoon" className="spoon__img" />
        <p className="p__opensans">
          Rooted in sophistication and inspired by French culinary traditions, Opulent is a celebration of artistry and passion.
          Every dish is thoughtfully curated, every detail intentionally crafted — reflecting our pursuit of perfection and our
          love for creating unforgettable dining experiences.
        </p>
        <button type="button" className="custom__button">Our Journey</button>
      </div>
    </div>
  </div>
);
export default AboutUs;
