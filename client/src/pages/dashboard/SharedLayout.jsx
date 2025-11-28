import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar, SmallSidebar, BigSidebar } from '../../components';

const SharedLayout = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  
  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  };

  return (
    <div className='dashboard'>
      <SmallSidebar showSidebar={showSidebar} toggleSidebar={toggleSidebar} />
      <BigSidebar showSidebar={showSidebar} />
      <div>
        <Navbar toggleSidebar={toggleSidebar} />
        <div className='dashboard-page'>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default SharedLayout;
