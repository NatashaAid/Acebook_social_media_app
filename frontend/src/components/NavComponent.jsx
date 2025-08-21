import { Home, Users, User, LogOut, Menu, X } from "lucide-react";
import { useUser } from "../context/UserContext";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const NavComponent = () => {
  const { logoutUser } = useUser();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1100);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1100);
      if (window.innerWidth > 1100) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setIsMenuOpen(false);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  if (isMobile) {
    return (
      <>
        {/* Burger Icon */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "5px",
          }}
        >
          {isMenuOpen ? (
            <X size={30} color="white" />
          ) : (
            <Menu size={30} color="white" />
          )}
        </button>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div
            style={{
              position: "fixed",
              top: "0",
              left: "0",
              width: "100%",
              height: "100vh",
              backgroundColor: "rgba(0, 0, 0, 0.9)",
              zIndex: "1000",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "30px",
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setIsMenuOpen(false)}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              <X size={30} color="white" />
            </button>

            {/* Menu Items */}
            <Link
              className="has-text-white is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
              to="/posts"
              style={{ textDecoration: "none", fontSize: "1.5rem" }}
              onClick={handleLinkClick}
            >
              <Home size={40} color="white" />
              <span style={{ marginTop: "10px" }}>Home</span>
            </Link>

            <Link
              className="has-text-white is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
              to="/friends"
              style={{ textDecoration: "none", fontSize: "1.5rem" }}
              onClick={handleLinkClick}
            >
              <Users size={40} color="white" />
              <span style={{ marginTop: "10px" }}>Friends</span>
            </Link>

            <Link
              className="has-text-white is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
              to="/profile"
              style={{ textDecoration: "none", fontSize: "1.5rem" }}
              onClick={handleLinkClick}
            >
              <User size={40} color="white" />
              <span style={{ marginTop: "10px" }}>Profile</span>
            </Link>

            <button
              className="has-text-white is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
              style={{
                border: "none",
                background: "none",
                cursor: "pointer",
                fontSize: "1.5rem",
              }}
              onClick={handleLogout}
            >
              <LogOut size={40} color="white" />
              <span style={{ marginTop: "10px" }}>Logout</span>
            </button>
          </div>
        )}
      </>
    );
  }

  // Desktop Version
  return (
    <nav style={{ width: "20%" }}>
      <ul
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
        }}
      >
        <li>
          <Link
            className="has-text-grey is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
            to="/posts"
            style={{ textDecoration: "none" }}
          >
            <Home size={30} color="purple" />
            <span className="custom-nav">Home</span>
          </Link>
        </li>
        <li>
          <Link
            className="has-text-grey is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
            to="/friends"
            style={{ textDecoration: "none" }}
          >
            <Users size={30} color="purple" />
            <span className="custom-nav">Friends</span>
          </Link>
        </li>
        <li className="custom-link">
          <Link
            className="has-text-grey is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
            to="/profile"
            style={{ textDecoration: "none" }}
          >
            <User size={30} color="purple" />
            <span className="custom-nav">Profile</span>
          </Link>
        </li>
        <li>
          <button
            className="has-text-grey is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
            style={{
              border: "none",
              background: "none",
              cursor: "pointer",
              padding: "0",
              margin: "0",
              marginTop: "2px",
              textDecoration: "none",
            }}
            onClick={handleLogout}
          >
            <LogOut size={30} color="purple" />
            <span className="custom-nav">Logout</span>
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default NavComponent;
