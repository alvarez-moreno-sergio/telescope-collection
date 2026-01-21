import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Overview from "./pages/Overview";
import Planets from "./pages/Planets";
import Satellites from "./pages/Satellites";
import MessierCatalog from "./pages/MessierCatalog";

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-background-dark text-white">
        <Sidebar />
        <div className="flex-1 p-12 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/planets" element={<Planets />} />
            <Route path="/satellites" element={<Satellites />} />
            <Route path="/messier" element={<MessierCatalog />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
