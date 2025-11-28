import React from 'react';

const StatItem = ({ count, title, icon, color, bcg }) => {
  return (
    <div className='stat-item' style={{ borderBottom: `5px solid ${color}` }}>
      <header>
        <span className='count' style={{ color: color }}>
          {count}
        </span>
        <div className='icon' style={{ background: bcg, color: color }}>
          {icon}
        </div>
      </header>
      <h5 className='title'>{title}</h5>
    </div>
  );
};

export default StatItem;
