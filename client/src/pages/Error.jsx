import React from 'react';
import { Link } from 'react-router-dom';

const Error = () => {
  return (
    <div className='full-page error-page'>
      <div>
        <h1>404</h1>
        <h3>Ohh! Page Not Found</h3>
        <p>We can't seem to find the page you're looking for</p>
        <Link to='/'>back home</Link>
      </div>
    </div>
  );
};

export default Error;
