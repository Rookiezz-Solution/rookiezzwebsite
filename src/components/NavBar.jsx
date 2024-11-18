import React, { useState } from 'react';
import Logo from '../assets/imgs/logo.png';
import Cross from '../assets/imgs/x.png';
import { Link } from "react-router-dom";
import './NavBar.css';

export default function NavBar() {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!isMobileMenuOpen);
    };

    const navIcon = isMobileMenuOpen ? (<i class="fa-solid fa-x fa-2xl" style={{color:'white',marginTop:'10px'}}></i>) : (
       <>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        </>
    )

    return (
        <header className="nav-bar">
            <a href="/" alt="company logo">
                <img className='logoformobile' src={Logo} height="50px" alt="Company Logo" />
            </a>
            <button className={`hamburger-menu ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}>
              {navIcon}
            </button>
            <ul className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <li className="nav-items-li" to ="/">
                    <Link className="nav-items" to="/" style={{ textDecoration: "none" }}>Home</Link>
                </li>
                <li className="nav-items-li">
                    <Link className="nav-items" to="/about" style={{ textDecoration: "none" }}>About Us</Link>
                </li>
                <li className="nav-items-li">
                    <Link className="nav-items" to="/service" style={{ textDecoration: "none" }}>Services</Link>
                </li>
                <li className="nav-items-li">
                    <Link className="nav-items" to="/contactUs" style={{ textDecoration: "none" }}>Contact us</Link>
                </li>
            </ul>
        </header>
    );
}
