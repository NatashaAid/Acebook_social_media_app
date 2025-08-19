import { Home, Users, User } from "lucide-react";

const NavComponent = () => {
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
          <a
            className="has-text-grey is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
            href="/posts"
          >
            <Home size={30} color="purple" />
            <span className="is-size-7">Home</span>
          </a>
        </li>
        <li>
          <a
            className="has-text-grey is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
            href="/friends"
          >
            <Users size={30} color="purple" />
            <span className="is-size-7">Friends</span>
          </a>
        </li>
        <li>
          <a
            className="has-text-grey is-flex is-flex-direction-column is-align-items-center has-text-weight-bold"
            href="/profile"
          >
            <User size={30} color="purple" />
            <span className="is-size-7">Profile</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default NavComponent;
