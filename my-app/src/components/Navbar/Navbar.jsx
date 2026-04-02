import React, { useState } from 'react'
import './Navbar.css'

import underline from '../../assets/nav_underline.svg'
import { Link } from 'react-scroll'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

const Navbar = ({ theme, onToggleTheme }) => {
  const [menu, setMenu] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  const handleMenuClick = (item) => {
    setMenu(item);
    setIsOpen(false); 
  };

  return (
    <div className='nav-bar'>


      <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
      <img
        src={menu_open}
        alt="Open menu"
        className='nav-mob-open'
        onClick={() => setIsOpen(true)}
      />

      <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
 
        <img
          src={menu_close}
          alt="Close menu"
          className="nav-mob-close"
          onClick={() => setIsOpen(false)}
        />

        <li>
          <Link to="home" smooth={true} duration={500} onClick={() => handleMenuClick("home")}>
            Home
          </Link>
          {menu === "home" && <img src={underline} alt='underline' />}
        </li>

        <li>
          <Link to="about" smooth={true} duration={500} onClick={() => handleMenuClick("about")}>
            About me
          </Link>
          {menu === "about" && <img src={underline} alt='underline' />}
        </li>

        <li>
          <Link to="services" smooth={true} duration={500} onClick={() => handleMenuClick("services")}>
            Services
          </Link>
          {menu === "services" && <img src={underline} alt='underline' />}
        </li>

        <li>
          <Link to="work" smooth={true} duration={500} onClick={() => handleMenuClick("portfolio")}>
            Portfolio
          </Link>
          {menu === "portfolio" && <img src={underline} alt='underline' />}
        </li>

        <li>
          <Link to="contact" smooth={true} duration={500} onClick={() => handleMenuClick("contact")}>
            Contact
          </Link>
          {menu === "contact" && <img src={underline} alt='underline' />}
        </li>
      </ul>
    </div>
  )
}

export default Navbar
