import React from 'react';
import { FaBars, FaSearch, FaUserCircle } from 'react-icons/fa';

function Header() {
  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      background: '#181818',
      padding: '0 20px',
      height: '64px',
      color: '#fff'
    }}>
      {/* Left Section: Hamburger & Logo */}
      <div style={{ display: 'flex', alignItems: 'center', marginRight: '24px' }}>
        <FaBars size={24} style={{ marginRight: '16px' }} />
        <span style={{ fontWeight: 'bold', fontSize: '1.2em', display: 'flex', alignItems: 'center' }}>
          <span style={{ color: '#ff0000', marginRight: '7px', fontSize: '1.5em' }}>▶</span>
          YouTube 
        </span>
      </div>
      {/* Search Bar */}
      <form style={{ flex: 1, maxWidth: '550px', display: 'flex' }}>
        <input
          type="text"
          placeholder="Search"
          style={{
            flex: 1,
            background: '#222',
            border: 'none',
            padding: '8px 12px',
            color: '#fff',
            borderRadius: '4px 0 0 4px'
          }}
        />
        <button
          type="submit"
          style={{
            background: '#333',
            border: 'none',
            padding: '0 12px',
            borderRadius: '0 4px 4px 0',
            color: '#fff'
          }}
        >
          <FaSearch />
        </button>
      </form>
      {/* Profile Icon */}
      <div style={{ marginLeft: '24px' }}>
        <FaUserCircle size={32} />
      </div>
    </header>
  );
}

export default Header;
