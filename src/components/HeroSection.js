import React from 'react';

const HeroSection = ({ title, subtitle, backgroundImage }) => {
  const style = backgroundImage
    ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {};

  return (
    <section className="hero text-white py-5" style={style}>
      <div className="container">
        <h1 className="display-4">{title}</h1>
        {subtitle && <p className="lead">{subtitle}</p>}
      </div>
    </section>
  );
};

export default HeroSection;
