


import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Logo from "../../assets/images/image.png";

const Header = () => {
  const location = useLocation();
  const [activeLink, setActiveLink] = useState("/");

  // Update active link berdasarkan URL saat ini
  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location.pathname]);

  // Fungsi untuk mengecek apakah link aktif
  const isActive = (path) => {
    return activeLink === path;
  };

  return (
    <header className="custom-header">
      <div className="container py-3">
        <Navbar expand="lg" className="custom-navbar">
          <Navbar.Brand href="/" className="logo-brand d-flex align-items-center">
            <img
              src={Logo}
              alt="Logo Majannang Beradat"
              width="45"
              height="45"
              className="me-2 logo-img"
            />
            <span className="logo-title">
              <span className="title-main">Majannang</span>
              <span className="title-sub">Beradat</span>
            </span>
          </Navbar.Brand>
          
          <Navbar.Toggle 
            aria-controls="basic-navbar-nav" 
            className="custom-toggler"
          />
          
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto custom-nav">
              <Nav.Link 
                href="/" 
                className={`nav-link-custom ${isActive("/") ? "active" : ""}`}
              >
                Home
              </Nav.Link>
              
              <Nav.Link 
                href="/about" 
                className={`nav-link-custom ${isActive("/about") ? "active" : ""}`}
              >
                Profil Desa
              </Nav.Link>
              
              <Nav.Link 
                href="/infografis" 
                className={`nav-link-custom ${isActive("/infografis") ? "active" : ""}`}
              >
                Infografis
              </Nav.Link>
              
              <Nav.Link 
                href="/nirannuang" 
                className={`nav-link-custom ${isActive("/nirannuang") ? "active" : ""}`}
              >
                Nirannuang
              </Nav.Link>
              
              <Nav.Link 
                href="/berita" 
                className={`nav-link-custom ${isActive("/berita") ? "active" : ""}`}
              >
                Berita
              </Nav.Link>
              
              <Nav.Link 
                href="/market" 
                className={`nav-link-custom ${isActive("/market") ? "active" : ""}`}
              >
                Market
              </Nav.Link>
              
              <Nav.Link 
                href="/contact" 
                className={`nav-link-custom ${isActive("/contact") ? "active" : ""}`}
              >
                Contact Us
              </Nav.Link>
              
              <Nav.Link 
                href="/login" 
                className={`nav-link-custom login-link ${isActive("/login") ? "active" : ""}`}
              >
                LOGIN
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Navbar>
      </div>
    </header>
  );
};

export default Header;