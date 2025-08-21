import { createContext, useState, useEffect, useContext } from "react";
import { login } from "../services/authentication";
import { useNavigate } from "react-router-dom";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [initialized, setInitialized] = useState(false);

  const navigate = useNavigate();

  const isLoggedIn = !!user;

  // Check localStorage on load
  useEffect(() => {
    const userStr = localStorage.getItem("user");
    const tokenStr = localStorage.getItem("token");

    if (userStr && tokenStr) {
      setUser(JSON.parse(userStr));
      setToken(tokenStr);
    }

    setInitialized(true);
  }, []);

  // Login function
  const loginUser = async (email, password) => {
    const data = await login(email, password);

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setUser(data.user);
    setToken(data.token);

    return data;
  };

  // Logout function
  const logoutUser = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
    setUser(null);
    setToken(null);
  };

  const updateUser = (updatedUserData) => {
  setUser(updatedUserData);
  localStorage.setItem('user', JSON.stringify(updatedUserData));
  };

  return (
    <UserContext.Provider
      value={{ user, token, isLoggedIn, loginUser, logoutUser, initialized, updateUser }}
    >
      {children}
    </UserContext.Provider>
  );
  
};

export const useUser = () => useContext(UserContext);
export { UserContext };
