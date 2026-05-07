import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import DonorForm from "./pages/DonorForm";
import Search from "./pages/Search";
import Dashboard from "./pages/Dashboard";
import Interested from "./pages/Interested";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donor" element={<DonorForm />} />
        <Route path="/search" element={<Search />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/interested" element={<Interested />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;