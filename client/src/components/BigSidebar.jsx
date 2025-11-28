import React from 'react';
import NavLinks from './NavLinks';
import Logo from './Logo';

const BigSidebar = ({ showSidebar }) => {
  return (
    <aside className='sidebar-wrapper'>
      <div
        className={
          showSidebar ? 'sidebar-container show-sidebar' : 'sidebar-container'
        }
      >
        <div className='content'>
          <header>
            <Logo />
          </header>
          <NavLinks />
        </div>
      </div>
    </aside>
  );
};
export default BigSidebar;
