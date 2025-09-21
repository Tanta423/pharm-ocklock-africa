import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Banner = () => {
  const localSrc = '/assets/images/banner.jpeg';
  const fallbackSrc = '/assets/images/hero-banner.svg';
  const [src, setSrc] = useState(localSrc);

  return (
    <div className="banner-wrapper" aria-hidden="false">
      <div className="banner container">
        <img
          src={src}
          srcSet="/assets/images/banner.jpeg 1200w, /assets/images/banner-800.jpeg 800w, /assets/images/banner-400.jpeg 400w"
          sizes="(max-width: 600px) 100vw, 1200px"
          alt="Pharma O'cklock Africa banner"
          loading="lazy"
          decoding="async"
          onError={() => setSrc(fallbackSrc)}
        />
        <div className="banner-cta">
          <h2>Delivering medicines safely and quickly</h2>
          <p className="mb-3">Order prescription and OTC medicines online — verified pharmacists review prescriptions before dispensing.</p>
          <Link className="btn btn-primary btn-cta" to="/contact">Contact us</Link>
        </div>
      </div>
    </div>
  );
};

export default Banner;
