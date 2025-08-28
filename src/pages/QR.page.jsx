import React from 'react';
import Hours from '../components/Hours';
import desktopImage from '../images/detailed-car-porsche.webp';
import mobileImage from '../images/detailed-truck-400-602.webp';

export const QR = () => {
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
      </>
  )
}
