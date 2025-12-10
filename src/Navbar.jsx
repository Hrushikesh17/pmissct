// // src/components/Navbar.jsx
// import React, { useState } from "react";
// import "./Navbar.css";

// function Navbar({ currentTheme, onToggleTheme }) {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const handleNavClick = (id) => {
//     const el = document.getElementById(id);
//     if (el) {
//       el.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//     setMenuOpen(false);
//   };

//   return (
//     <nav className="nav-container">
//       <div className="nav-left">
//         <div className="nav-logo" onClick={() => handleNavClick("top")}>
//           Gratitude <span>Gallery</span>
//         </div>
//       </div>

//       <div className="nav-right">
//         <button
//           className="theme-toggle"
//           onClick={onToggleTheme}
//           type="button"
//         >
//           {currentTheme === "dark" ? "Light Mode" : "Dark Mode"}
//         </button>

//         <ul className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
//           <li>
//             <button onClick={() => handleNavClick("home")} className="nav-link">
//               Home
//             </button>
//           </li>
//           <li>
//   <button
//     onClick={() => handleNavClick("feedback")}
//     className="nav-link"
//   >
//     Feedback
//   </button>
// </li>

//           <li>
//             <button
//               onClick={() => handleNavClick("trainers")}
//               className="nav-link"
//             >
//               Trainers
//             </button>

//           </li>
//           <li>
//             <button
//               onClick={() => handleNavClick("students")}
//               className="nav-link"
//             >
//               Students
//             </button>
//           </li>
//           <li>
//             <button
//               onClick={() => handleNavClick("footer")}
//               className="nav-link"
//             >
//               About
//             </button>
//           </li>
//         </ul>

//         <button
//           className={`hamburger ${menuOpen ? "open" : ""}`}
//           onClick={() => setMenuOpen((prev) => !prev)}
//           type="button"
//           aria-label="Toggle navigation"
//         >
//           <span />
//           <span />
//           <span />
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;




import React, { useState } from "react";
import "./Navbar.css";
import Switch from "./Switch"; // ← import the toggle

function Navbar({ currentTheme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false);
  };

  return (
    <nav className="nav-container">
      <div className="nav-left">
        <div className="nav-logo" onClick={() => handleNavClick("top")}>
          Gratitude <span>Gallery</span>
        </div>
      </div>

      <div className="nav-right">
        {/* Theme toggle switch */}
        <div className="theme-toggle-wrapper">
          <Switch
            checked={currentTheme === "dark"}
            onChange={onToggleTheme}
          />
        </div>

        <ul className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
          <li>
            <button
              onClick={() => handleNavClick("home")}
              className="nav-link"
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick("feedback")}
              className="nav-link"
            >
              Feedback
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick("trainers")}
              className="nav-link"
            >
              Trainers
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick("students")}
              className="nav-link"
            >
              Students
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick("footer")}
              className="nav-link"
            >
              About
            </button>
          </li>
        </ul>

        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          type="button"
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
