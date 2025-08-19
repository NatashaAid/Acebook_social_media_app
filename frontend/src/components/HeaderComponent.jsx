import NavComponent from "./NavComponent";
import { useUser } from "../context/UserContext";

const HeaderComponent = () => {
  const { isLoggedIn } = useUser();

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
        {isLoggedIn && <NavComponent />}
      </header>
    </div>
  );
};

export default HeaderComponent;
