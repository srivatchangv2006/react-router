import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <div className="content">
        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;


