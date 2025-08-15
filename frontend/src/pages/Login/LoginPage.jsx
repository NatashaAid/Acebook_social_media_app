import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../../services/authentication";

import "./LoginPage.css"

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage]=useState("")
  const[messageColor, setMessageColor]=useState("")
  const navigate = useNavigate();

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validateEmail(email)){
      setMessage("Please enter a valid email address")
      setMessageColor("#ff4d4d");
      return;
    }

    else if(!password){
      setMessage("Please enter your password")
      setMessageColor("#ff4d4d");
      return;
    }
    else{
      setMessage("")
      setMessageColor("")
    }
    try {
      const token = await login(email, password);
      if(!token){
        setMessage("Invalid email or password");
        setMessageColor("#ff4d4d");
        return;
      }
      localStorage.setItem("token", token);
      navigate("/posts");
    } catch (err) {
      console.error(err);
      setMessage("Login failed");
      setMessageColor("#ff4d4d");
      navigate("/login");
    }
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
      if (!validateEmail(email)){
      setMessage("Please enter a valid email address")
      setMessageColor("#ff4d4d");
      return;
    }
    else{
      setMessage("")
      setMessageColor("");
      return;
    }
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }

  return (
    <div className="form-wrapper">
      <h2 className="title">Login</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={handleEmailChange}
        />
        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={handlePasswordChange}
        />
        <p id ="message" style={{backgroundColor:messageColor, padding: "5px"}}>{message}</p>
        <input role="submit-button" id="submit" type="submit" value="Submit" />
      </form>
      <button type="button" onClick={() => navigate("/signup")} className="toggle-button">
        Dont have an account? Sign up
      </button>
    </div>
  );
}
