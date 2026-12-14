import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./component/navbar";
import Footer from "./component/footer";

import Home from "./pages/home";
import Hospitals from "./pages/hospitals";
import Doctors from "./pages/doctor";
import Emergency from "./pages/emergency";
import HealthAssistant from "./pages/healthassistence";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hospitals" element={<Hospitals />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/health-assistant" element={<HealthAssistant />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/patient/dashboard" element={<Dashboard />} />
      </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
