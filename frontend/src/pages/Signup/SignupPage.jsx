import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { signup } from "../../services/authentication";
import "./SignupPage.css";

export function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageColor, setMessageColor] = useState("");
  const navigate = useNavigate();

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  function validateName(name) {
    const regex = /^[a-zA-Z\s'-]+$/; // allows letters, spaces, hyphens, apostrophes
    return regex.test(name);
  }

  //makes sure password passes certain criteria
  function validatePassword(password) {
    const errors = [];

    if (password.length < 8) {
      errors.push("At least 8 characters");
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("At least one uppercase letter");
    }
    if (!/[a-z]/.test(password)) {
      errors.push("At least one lowercase letter");
    }
    if (!/\d/.test(password)) {
      errors.push("At least one number");
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push("At least one special character");
    }
    if (/\s/.test(password)) {
      errors.push("No spaces allowed");
    }

    return errors;
  }

  //checks password to make sure it displays correct message and that they match
  function checkPassword(password, confirmPassword) {
    const validationErr = validatePassword(password);

    if (validationErr.length > 0) {
      setMessage("Password invalid: " + validationErr.join(", "));
      setMessageColor("#ff4d4d");
      return false;
    }

    if (!password || !confirmPassword) {
      setMessage("Password can't be empty");
      setMessageColor("#ff4d4d");
      return false;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      setMessageColor("#ff4d4d");
      return false;
    } else {
      setMessage("Passwords match");
      setMessageColor("#3ae374");
      return true;
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    // Validate names
    if (!validateName(firstName) || !validateName(lastName)) {
      setMessage("Names must only contain letters");
      setMessageColor("#ff4d4d");
      return;
    }

    // Validate email
    if (!validateEmail(email)) {
      setMessage("Please enter a valid email address");
      setMessageColor("#ff4d4d");
      return;
    }

    // Validate password
    const passwordsMatch = checkPassword(password, confirmPassword);
    if (!passwordsMatch) return;

    try {
      await signup(email, password, firstName, lastName);
      navigate("/");
    } catch (err) {
      console.error(err);
      navigate("/signup");
    }
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }

  function handleFirstNameChange(event) {
    setFirstName(event.target.value);
  }

  function handleLastNameChange(event) {
    setLastName(event.target.value);
  }

  function handleCnfrmPasswordChange(event) {
    const newConfirm = event.target.value;
    setConfirmPassword(newConfirm);
    checkPassword(password, newConfirm);
  }

  return (
    <div className="form-wrapper">
      <h2 className="title">Signup</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="first-name">First Name:</label>
        <input
          id="first-name"
          type="text"
          value={firstName}
          onChange={handleFirstNameChange}
        />
        <label htmlFor="last-name">Last Name:</label>
        <input
          id="last-name"
          type="text"
          value={lastName}
          onChange={handleLastNameChange}
        />
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="text"
          value={email}
          onChange={handleEmailChange}
        />
        <label htmlFor="password">Password:</label>
        <input
          placeholder="Password"
          id="password"
          type="password"
          value={password}
          onChange={handlePasswordChange}
        />
        <label htmlFor="cnfrm-password">Confirm Password:</label>
        <input
          placeholder="Confirm"
          id="cnfrm-password"
          type="password"
          value={confirmPassword}
          onChange={handleCnfrmPasswordChange}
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
        onClick={() => navigate("/")}
        className="toggle-button"
      >
        Already have an account? Log in
      </button>
    </div>
  );
}
