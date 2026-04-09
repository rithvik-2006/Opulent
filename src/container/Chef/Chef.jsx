import React from 'react';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Chef.css';

const Chef = () => (
  <div className="app__bg app__wrapper section__padding">
    <div className="app__wrapper_img app__wrapper_img-reverse">
      <img src={images.chef} alt="chef_image" />
    </div>

    <div className="app__wrapper_info">
      <SubHeading title="Chef’s Word" />
      <h1 className="headtext__cormorant">What we believe in</h1>

      <div className="app__chef-content">
        <div className="app__chef-content_quote">
          <img src={images.quote} alt="quote_image" />
          <p className="p__opensans">
            Cooking is an art of emotion, where every ingredient tells a story and every dish reflects a passion for perfection.
          </p>
        </div>

        <p className="p__opensans">
          At Opulent, we believe true elegance lies in simplicity refined to its finest form.
          Our philosophy is rooted in balance — of flavors, textures, and experiences.
          Each plate is thoughtfully crafted to evoke a sense of warmth, sophistication, and timeless indulgence.
          We do not merely serve food, we create moments meant to be savored.
        </p>
      </div>

      <div className="app__chef-sign">
        <p>Kevin Luo</p>
        <p className="p__opensans">Chef & Founder</p>
        <img src={images.sign} alt="sign_image" />
      </div>
    </div>
  </div>
);

export default Chef;
