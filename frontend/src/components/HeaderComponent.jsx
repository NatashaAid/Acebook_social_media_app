//

import { useNavigate } from "react-router-dom";
import NavComponent from "./NavComponent";

const HeaderComponent = () => {
  const navigate = useNavigate;
  const token = localStorage.getItem("token");

  const loggedIn = token !== null;

  if (!loggedIn) {
    navigate("/login");
    return;
  }
  return (
    <div>
      <header
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <h1 style={{ color: "white", fontWeight: "bold", fontSize: "2rem" }}>
          Acebook
        </h1>
        {loggedIn && <NavComponent />}
      </header>
    </div>
  );
};

export default HeaderComponent;
