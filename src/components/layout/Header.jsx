import { useState } from "react";
import { MenuIcon, ShoppingBagIcon, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Box } from "@mui/material";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const location = useLocation();

  const toggleMobileMenu = () => {
    if (!mobileMenuOpen) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    if (location.pathname !== "/") {
      window.location.href = `/#${id}`;
    } else {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm flex items-center justify-between py-4 px-4 lg:px-8">

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={toggleMobileMenu}
            className="p-2 text-gray-900 hover:text-gray-900 transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>

        {/* Left Nav */}
        <nav className="hidden md:flex items-center space-x-12 text-xl font-semibold tracking-wide text-gray-900">
          <Link
            to="/shop"
            className={`hover:text-gray-600 transition ${
              location.pathname === "/shop" ? "underline underline-offset-4" : ""
            }`}
          >
            SHOP
          </Link>
          <button
            onClick={() => scrollToSection("men")}
            className={`hover:text-gray-900 transition ${
              activeSection === "men" ? "underline underline-offset-4" : ""
            }`}
          >
            MEN
          </button>
          <button
            onClick={() => scrollToSection("women")}
            className={`hover:text-gray-900 transition ${
              activeSection === "women" ? "underline underline-offset-4" : ""
            }`}
          >
            WOMEN
          </button>
        </nav>

        {/* Center Logo */}
        <Link
          to="/"
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            textDecoration: "none",
          }}
        >
          <Box
            sx={{
              fontSize: "2.2rem",
              fontWeight: 700,
              fontFamily: "'Playfair Display', serif",
              letterSpacing: "0.08em",
              background: "linear-gradient(120deg, #111, #555, #111)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              position: "relative",
              overflow: "hidden",
              "&::after": {
                content: '""',
                position: "absolute",
                top: 0,
                left: "-100%",
                height: "100%",
                width: "100%",
                background:
                  "linear-gradient(120deg, rgba(255,255,255,0.2), rgba(255,255,255,0.8), rgba(255,255,255,0.2))",
                animation: "shimmer 3.5s infinite",
              },
              "@keyframes shimmer": {
                "0%": { left: "-100%" },
                "50%": { left: "100%" },
                "100%": { left: "100%" },
              },
            }}
          >
            Double D
          </Box>
        </Link>

        {/* Right Nav */}
        <nav className="hidden md:flex items-center space-x-4 text-sm font-medium tracking-wide text-gray-900">
          <button
            onClick={() => scrollToSection("about")}
            className={`hover:text-gray-600 transition ${
              activeSection === "about" ? "underline underline-offset-4" : ""
            }`}
          >
            ABOUT US
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className={`hover:text-gray-600 transition ${
              activeSection === "contact" ? "underline underline-offset-4" : ""
            }`}
          >
            CONTACT US
          </button>
          <button className="p-2 text-gray-900 hover:text-gray-900 transition">
            <ShoppingBagIcon size={20} />
          </button>
        </nav>

        {/* Shopping Bag - Mobile */}
        <div className="md:hidden">
          <button className="p-2 text-gray-900 hover:text-gray-700 transition">
            <ShoppingBagIcon size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-white shadow-md p-6 z-40">
          <nav className="flex flex-col space-y-6 text-lg font-semibold text-gray-900 tracking-wide">
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className={`hover:text-gray-600 transition ${
                location.pathname === "/Shop" ? "underline underline-offset-4" : ""
              }`}
            >
              SHOP
            </Link>
            <button onClick={() => scrollToSection("men")}>MEN</button>
            <button onClick={() => scrollToSection("women")}>WOMEN</button>
            <button onClick={() => scrollToSection("about")}>ABOUT US</button>
            <button onClick={() => scrollToSection("contact")}>CONTACT US</button>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
