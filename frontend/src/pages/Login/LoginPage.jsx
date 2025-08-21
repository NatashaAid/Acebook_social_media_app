import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import "./LoginPage.css";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageColor, setMessageColor] = useState("");
  const navigate = useNavigate();
  const { loginUser, user, initialized } = useUser();

  useEffect(() => {
    if (initialized && user) {
      navigate("/posts");
    }
  }, [initialized, user, navigate]);

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateEmail(email)) {
      setMessage("Please enter a valid email address");
      setMessageColor("#ff4d4d");
      return;
    }

    if (!password) {
      setMessage("Please enter your password");
      setMessageColor("#ff4d4d");
      return;
    }

    // Clear old messages
    setMessage("");
    setMessageColor("");

    try {
      await loginUser(email, password); // should throw if invalid
      navigate("/posts");
    } catch (err) {
      console.error(err);

      if (
        err.message.includes("Wrong Password") ||
        err.message.includes("Invalid") ||
        err.message.includes("User not found")
      ) {
        setMessage("Invalid email or password"); // generic message
      } else {
        setMessage("Login failed"); // fallback
      }

      setMessageColor("#ff4d4d");
    }
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }

  function inputValidation() {
    if (!validateEmail(email)) {
      setMessage("Please enter a valid email address");
      setMessageColor("#ff4d4d");
      return;
    } else {
      setMessage("");
      setMessageColor("");
      return;
    }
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
          onBlur={inputValidation}
        />
        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={handlePasswordChange}
        />
        <p
          id="message"
          style={{ backgroundColor: messageColor, padding: "5px" }}
        >
          {message}
        </p>
        <input role="submit-button" id="submit" type="submit" value="Submit" />
      </form>
      <button
        type="button"
        onClick={() => navigate("/signup")}
        className="toggle-button"
      >
        Dont have an account? Sign up
      </button>
    </div>
  );
}
