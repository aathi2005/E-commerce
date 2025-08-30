import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [signupData, setSignupData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your signup logic here
    alert("Signup successful!");
    navigate("/login"); // Navigate to login page
  };

 
  const backgroundStyle = {
    minHeight: "100vh",
    width: "100vw",
    background: `url('https://images.unsplash.com/photo-1573201106611-1de49dfada5d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG9tZSUyMGFuZCUyMGdhcmRlbnxlbnwwfHwwfHx8MA%3D%3D') center/cover no-repeat`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };


  const boxStyle = {
    background: "rgba(255,255,255,0.3)",
    boxShadow: "0 8px 32px 0 rgba(31,38,135,0.37)",
    backdropFilter: "blur(8px)",
    borderRadius: "16px",
    padding: "40px",
    minWidth: "320px",
    maxWidth: "90vw",
    border: "1px solid rgba(255,255,255,0.18)",
  };

  return (
    <div style={backgroundStyle}>
      <div style={boxStyle}>
        <h2 style={{ textAlign: "center", color: "#228B22" }}>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={signupData.username}
            onChange={handleChange}
            style={{ display: "block", margin: "10px 0", width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={signupData.email}
            onChange={handleChange}
            style={{ display: "block", margin: "10px 0", width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={signupData.password}
            onChange={handleChange}
            style={{ display: "block", margin: "10px 0", width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
            required
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              background: "#228B22",
              border: "none",
              color: "#fff",
              fontWeight: "bold",
              marginTop: "10px",
              cursor: "pointer"
            }}
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}