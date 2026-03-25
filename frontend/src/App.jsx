import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Donate from "./pages/Donate";
import Contact from "./pages/Contact";
import Volunteer from "./pages/Volunteer";
import ReportDisaster from "./pages/ReportDisaster";
import RequestHelp from "./pages/RequestHelp";
import Admin from "./pages/Admin";
import Camps from "./pages/Camps";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/report" element={<ReportDisaster />} />
          <Route path="/help" element={<RequestHelp />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/camps" element={<Camps />} />
        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;