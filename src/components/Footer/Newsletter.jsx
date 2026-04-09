import React from 'react';

import SubHeading from '../SubHeading/SubHeading';
import './Newsletter.css';

// const Newsletter = () => (
//   <div className="app__newsletter">
//     <div className="app__newsletter-heading">
//       <SubHeading title="Newsletter" />
//       <h1 className="headtext__cormorant">Subscribe To Our Newsletter</h1>
//       <p className="p__opensans">And never miss latest Updates!</p>
//     </div>
//     <div className="app__newsletter-input flex__center">
//       <input type="email" placeholder="Enter your email address" />
//       <button type="button" className="custom__button">Subscribe</button>
//     </div>
//   </div>
// );
const Newsletter = () => (
  <div className="app__newsletter">
    <div className="app__newsletter-heading">
      <SubHeading title="Lettre d’information" />
      <h1 className="headtext__cormorant">Restez en Contact</h1>
      <p className="p__opensans">
        Recevez nos dernières nouveautés et inspirations culinaires
      </p>
    </div>

    <div className="app__newsletter-input flex__center">
      <input
        type="email"
        placeholder="Entrez votre adresse e-mail"
      />
      <button type="button" className="custom__button">
        S’abonner
      </button>
    </div>
  </div>
);
export default Newsletter;
