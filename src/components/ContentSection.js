import React from 'react';

const ContentSection = ({ id, heading, children }) => {
  return (
    <section id={id} className="mb-5">
      <h2 className="mb-3">{heading}</h2>
      <div className="content">
        {children}
      </div>
    </section>
  );
};

export default ContentSection;
