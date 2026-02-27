
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AuthPage from "./pages/AuthPage";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/">All Issues</NavLink>
        <NavLink to="/open">Open</NavLink>
        <NavLink to="/resolved">Resolved</NavLink>
        <NavLink to="/login">Sign In</NavLink>
        <NavLink to="/signup">Sign Up</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard filter="all" />} />
        <Route path="/open" element={<Dashboard filter="open" />} />
        <Route path="/resolved" element={<Dashboard filter="resolved" />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
