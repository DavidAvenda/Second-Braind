import React, { useState } from "react"; 
import "./Navbar.scss";
import LanguageSelector from "../../ui/LanguageSelector/LanguageSelector";
import { useTranslation } from "react-i18next";
import Logo_Second_Brain from "../../ui/Logo_Second_Brain/Logo_Second_Brain";

export default function Navbar() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href'); 


    if (href && href.startsWith("#")) {
      e.preventDefault(); 
      const sectionId = href.substring(1);
      const section = document.getElementById(sectionId);
      section?.scrollIntoView({ behavior: "smooth" });
    }

    closeMenu();
  };

  return (
    <header className="navbar" role="banner">
      <Logo_Second_Brain />

      <button
        className="hamburger-button"
        onClick={toggleMenu}
        aria-label={isMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
        aria-controls="main-nav-links"
        aria-expanded={isMenuOpen}
      >
        <div></div>
        <div></div>
        <div></div>
      </button>

      <nav
        id="main-nav-links"
        className={`links ${isMenuOpen ? "is-open" : ""}`}
        aria-label="Main Navigation"
        role="navigation"
      >
        <a href="#home" className="link" onClick={handleNavLinkClick}>
          {t("navbar.linkhome")}
        </a>
        <a href="#about-us" className="link" onClick={handleNavLinkClick}>
          {t("navbar.linkaboutus")}
        </a>
        <a href="#prices" className="link" onClick={handleNavLinkClick}>
          {t("navbar.linkplans")}
        </a>
        <a href="#contact-us" className="link" onClick={handleNavLinkClick}>
          {t("navbar.linkcontactus")}
        </a>
        <LanguageSelector />
      </nav>
    </header>
  );
}