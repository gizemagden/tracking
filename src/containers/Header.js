import React from 'react';

import '../styles/header.less';

const Hamburger = () => (
  <svg width="36" height="24" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 24H36V20H0V24ZM0 14H36V10H0V14ZM0 0V4H36V0H0Z" fill="#400341" />
  </svg>
);

const Header = () => {
  return (
    <div className="header">
      <div className="hamburger header-elem">
        <Hamburger />
      </div>
      <div className="hamburger header-elem">
        Pinned messages
      </div>
      <div className="hamburger header-elem">
        Tasks
      </div>
      <div className="logo">
      </div>
    </div>
  );
}

export default Header;