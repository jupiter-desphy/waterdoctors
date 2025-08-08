import React from 'react';
import Hours from '../components/Hours';
// import Address from '../components/Address';
// import WhoWeAre from '../components/WhoWeAre';
// import Reviews from '../components/Reviews';
// import Services from '../components/Services';
// import Marquee from '../components/Marquee';

import desktopImage from '../images/detailed-car-porsche.webp';
import mobileImage from '../images/detailed-truck-400-602.webp';

export const Landing = () => {

  const bgImage = window.innerWidth > window.innerHeight ? desktopImage : mobileImage;

  return (
    <>
      <div className="hero-container" style={{ backgroundImage: `url(${bgImage})` }}>
        <div>
      <h1 className='landing-h1'>
          Pro Car Detailing <br></br>
        <span>
          On Your Driveway
        </span>
      </h1>
      {/* <h2 className='subheader'>
        No errand to run. 
      </h2> */}
        </div>
      </div>
      <div className='columns'>
        <div className="west-side" >
          <a href='tel:5032908296' id='call'>
            Call or Text (503)290-8296
          </a>
        </div>
          {/* <Address /> */}
        <div className='east-side'>
          <div>
          {/* <h3 className="shown">HOURS</h3> */}
          <Hours />
          </div>
        </div>
      </div>

      {/* <Marquee hrefURl={'https://booksy.com/en-us/720068_tabor-barbershop_barber-shop_134776_portland'}
        leftText={'Kids, senior & military discounts!'}
        rightText={'Walk-ins welcome!'} />
      <br />
      <WhoWeAre />
      <Reviews /> */}
      {/* <Services /> */}
    </>
  )
}

/* <div className='columns'>

  <div className='hours' >
    <h2>
      HOURS
    </h2><Hours />
  </div>

  <div className='call'>
    <h2>
      CALL
    </h2>
    <PhoneNumber />
  </div>
  <div className='directions'>
    <h2>
      DIRECTIONS
    </h2>
    <Address />
    <br></br>
  </div>
</div> */
/* <GoogleMap width={"100%"} height={'300px'} /> */