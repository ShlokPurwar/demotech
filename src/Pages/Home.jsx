import React from "react";
import demoImage from "../assets/pexels.jpg";

function Home() {
  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>
      <img
        src={demoImage}
        alt=""
        style={{ width: "100%", height: "100vh", objectFit: "cover" }}
      />
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "5%",
          color: "#fff",
          background: "rgba(0,0,0,0.4)",
          padding: "24px 32px",
          borderRadius: "8px",
          fontSize: "2.5rem",
          fontWeight: "bold",
          letterSpacing: "1px",
        }}
      >
        Technology Connects Us Beyond Distance!!!
      </div>
    </div>
  );
}

export default Home;
