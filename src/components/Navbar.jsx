
// import { useState } from "react";
// import { Menu, X, ArrowUpRight } from "lucide-react";
// import "./Navbar.css";
// import { Link } from "react-router-dom";

// const navLinks = [
//   { name: "Home", id: "home" },
//   { name: "About", id: "about" },
//   { name: "Stack", id: "stack" },
//   { name: "Services", id: "services" },
//   { name: "Projects", id: "projects" },
//   { name: "Contact", id: "contact" },
// ];

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [active, setActive] = useState("home");

//   return (
//     <header className="navbar-wrapper">
//       <nav className="navbar">
//         <button
//           className="mobile-menu"
//           onClick={() => setMenuOpen(!menuOpen)}
//           aria-label="Toggle navigation"
//         >
//           {menuOpen ? <X /> : <Menu />}
//         </button>

//         <div className={`nav-links ${menuOpen ? "open" : ""}`}>
//           {navLinks.map((link) => (
//       <a
//   key={link.id}
//   href={`/#${link.id}`}
//   className={active === link.id ? "active" : ""}
//   onClick={() => {
//     setActive(link.id);
//     setMenuOpen(false);
//   }}
// >
//   {link.name}
// </a>
//           ))}
//         </div>

//       <Link to="/signup" className="signup-button">
//   Sign Up <ArrowUpRight size={15} />
// </Link>
//       </nav>
//     </header>
//   );
// }

// export default Navbar;



import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Stack", id: "stack" },
  { name: "Services", id: "services" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              className={activeSection === link.id ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>

        <Link to="/signup" className="signup-button">
          Sign Up <ArrowUpRight size={15} />
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
