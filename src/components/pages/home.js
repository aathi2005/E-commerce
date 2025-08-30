import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://plus.unsplash.com/premium_photo-1678836292816-fdf0ac484cf1?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG9tZSUyMGFuZCUyMGdhcmRlbnxlbnwwfHwwfHx8MA%3D%3D')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Overlay Box */}
      <div
        style={{
          background: "rgba(98, 92, 92, 0.6)", // dark semi-transparent background
          padding: "50px",
          borderRadius: "20px",
          textAlign: "center",
          color: "#fff",
          boxShadow: "0 8px 20px rgba(241, 226, 226, 0.5)",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "2rem",
            color: "#16e016ff",
            textShadow: "2px 2px 8px #423e3eff",
          }}
        >
          Welcome to My Green World
        </h1>

        <div style={{ display: "flex", gap: "20px", marginBottom: "2rem", justifyContent: "center" }}>
          <Link
            to="/login"
            style={{
              padding: "10px 30px",
              background: "#228B22",
              color: "#fff",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
              boxShadow: "2px 2px 8px #000",
              transition: "0.3s",
            }}
          >
            Login
          </Link>
          <Link
            to="/signup"
            style={{
              padding: "10px 30px",
              background: "#32CD32",
              color: "#fff",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
              boxShadow: "2px 2px 8px #000",
              transition: "0.3s",
            }}
          >
            Sign Up
          </Link>
        </div>

        <Link
          to="/products"
          style={{
            padding: "10px 30px",
            background: "#fff",
            color: "#228B22",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
            boxShadow: "2px 2px 8px #000",
            transition: "0.3s",
          }}
        >
          Go to Products
        </Link>
      </div>
    </div>
  );
}
