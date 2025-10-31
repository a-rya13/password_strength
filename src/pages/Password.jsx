import React, { useState } from "react";

function ValidatePassword() {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");

  const checkStrength = (pwd) => {
    let strengthScore = 0;

    if (/[a-z]/.test(pwd)) strengthScore++; // lowercase
    if (/[A-Z]/.test(pwd)) strengthScore++; // uppercase
    if (/[0-9]/.test(pwd)) strengthScore++; // numbers
    if (/[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(pwd)) strengthScore++; // special chars
    if (pwd.length >= 6) strengthScore++; // length check
    if (pwd.length >= 10) strengthScore++; // extra points for long passwords

    if (pwd.trim() === "") {
      setStrength("Invalid");
    } else if (strengthScore <= 1) {
      setStrength("Very Weak");
    } else if (strengthScore === 2) {
      setStrength("Weak");
    } else if (strengthScore === 3) {
      setStrength("Good");
    } else if (strengthScore === 4) {
      setStrength("Strong");
    } else {
      setStrength("Very Strong");
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    checkStrength(value);
  };

  return (
    <div className="password-container">
      <h2>Password Strength Checker</h2>
      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={handleChange}
        className="password-input"
      />
      <p className={`strength-label ${strength.toLowerCase()}`}>
        Strength: {strength}
      </p>
    </div>
  );
}

export default ValidatePassword;
