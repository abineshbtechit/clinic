// Patient.jsx
import { io } from "socket.io-client";
import { useEffect, useState } from "react";

const socket = io("http://localhost:5000");

export default function Patient2() {
  const [token, setToken] = useState(0);

  useEffect(() => {
    socket.on("token_update", setToken);
    return () => socket.off("token_update");
  }, []);

  return <h2>Now Serving Token: {token}</h2>;
}
