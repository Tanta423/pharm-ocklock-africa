import React from 'react';

const TableOfContents = ({ items }) => {
  return (
    <nav className="my-4">
      <h5>Contents</h5>
      <ul className="list-unstyled">
        {items.map((item, idx) => (
          <li key={idx}>
            <a href={item.href} className="text-decoration-none">{item.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TableOfContents;
