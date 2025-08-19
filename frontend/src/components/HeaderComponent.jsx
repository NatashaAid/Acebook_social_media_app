//

import { useNavigate } from "react-router-dom";
import NavComponent from "./NavComponent";

const HeaderComponent = () => {
  const userStr = localStorage.getItem("user");
  const user = JSON.parse(userStr);
  const loggedIn = user !== null;
  console.log(loggedIn);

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
