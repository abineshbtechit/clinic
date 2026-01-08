// Doctor.jsx
import { io } from "socket.io-client";
import { useEffect, useState } from "react";
import "./App.css";

const socket = io("http://localhost:5000");

export default function Doctor() {
  const [token, setToken] = useState(0);

  useEffect(() => {
    socket.on("token_update", setToken);
    return () => socket.off("token_update");
  }, []);


 

  return (
    <div className="doctor-container">
      <h1>Doctor Dashboard</h1>

      <div className="token-card">
        <p>Now Serving</p>
        <h2>{token}</h2>
      </div>

      <button
        className="next-btn"
        onClick={() => socket.emit("next_token")}
      >
        Next Token ▶
      </button>
    </div>



  );
}
