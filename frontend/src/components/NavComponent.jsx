import { Home, Users, User, LogOut } from "lucide-react";
import { useUser } from "../context/UserContext";
import { Link } from "react-router-dom";

const NavComponent = () => {
  const { logoutUser } = useUser();

  const handleLogout = () => {
    logoutUser();
  };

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
