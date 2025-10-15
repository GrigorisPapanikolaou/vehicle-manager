import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Vehicles from "./pages/Vehicles";
import Repairs from "./pages/Repairs";
import FuelLogs from "./pages/FuelLogs";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow p-4 flex space-x-4">
          <Link className="text-blue-600 font-semibold" to="/">Vehicles</Link>
          <Link className="text-blue-600 font-semibold" to="/repairs">Repairs</Link>
          <Link className="text-blue-600 font-semibold" to="/fuel">Fuel Logs</Link>
        </nav>
        <main className="p-6">
          <Routes>
            <Route path="/" element={<Vehicles />} />
            <Route path="/repairs" element={<Repairs />} />
            <Route path="/fuel" element={<FuelLogs />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
