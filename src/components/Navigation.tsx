import React, { useEffect, useState } from "react";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";

const navItems = [
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Credentials", "credentials"],
  ["Contact", "contact"],
];

interface NavigationProps {
  parentToChild: { mode: string };
  modeChange: () => void;
}

function Navigation({ parentToChild, modeChange }: NavigationProps) {
  const { mode } = parentToChild;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className={`site-nav${scrolled ? " site-nav-scrolled" : ""}`}>
      <a className="nav-brand" href="#about" onClick={closeMenu} aria-label="Nabin Shrestha home">
        NS<span></span>
      </a>
      <nav className={mobileOpen ? "nav-links nav-links-open" : "nav-links"} aria-label="Main navigation">
        {navItems.map(([label, section]) => (
          <a key={section} href={`#${section}`} onClick={closeMenu}>{label}</a>
        ))}
        <a className="nav-cta" href="mailto:shresthanabin798@gmail.com" onClick={closeMenu}>Let’s talk</a>
      </nav>
      <div className="nav-controls">
        <IconButton
          className="theme-toggle"
          onClick={modeChange}
          aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
          size="small"
        >
          {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
        <IconButton
          className="menu-toggle"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          size="small"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </div>
    </header>
  );
}

export default Navigation;
