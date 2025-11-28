import React from 'react';
import { FaTimes } from 'react-icons/fa';
import Logo from './Logo';
import NavLinks from './NavLinks';

const SmallSidebar = ({ showSidebar, toggleSidebar }) => {
  return (
    <aside className={showSidebar ? 'sidebar-container show-sidebar' : 'sidebar-container'}>
      <div className='content'>
        <button className='close-btn' onClick={toggleSidebar}>
          <FaTimes />
        </button>
        <header>
          <Logo />
        </header>
        <NavLinks toggleSidebar={toggleSidebar} />
      </div>
    </aside>
  );
};
export default SmallSidebar;
