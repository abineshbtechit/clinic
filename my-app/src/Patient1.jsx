import { io } from "socket.io-client";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

const socket = io("http://localhost:5000");

export default function Patient1() {
  const [token, setToken] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    socket.on("token_update", setToken);
    return () => socket.off("token_update");
  }, []);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="patient-container">
      <h1>Clinic Token Status</h1>

      <div className="token-box">
        <p>Now Serving</p>
        <h2>{token}</h2>
      </div>

      <span className="wait-text">
        Please wait, your turn will be called 🙏
      </span>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
