import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Doctor from "./Doctor";
import Patient1 from "./Patient1";
import Patient2 from "./Patient2";
import Signup from "./Signup";
import Login from "./Login"
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />}/>
        <Route path="/" element={<Signup />}/>
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/patient1" element={<Patient1 />} />
        <Route path="/patient2" element={<Patient2 />} />
      </Routes>
    </Router>
  );
}

export default App;