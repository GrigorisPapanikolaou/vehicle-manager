// src/pages/FuelLogs.js
import { useState, useEffect } from "react";
import { getData, setData } from "../localStorage";
import { FaTrash } from "react-icons/fa";

export default function FuelLogs() {
  const [vehicles, setVehicles] = useState([]);
  const [fuelLogs, setFuelLogs] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [kmOrHours, setKmOrHours] = useState("");
  const [fuelDate, setFuelDate] = useState("");
  const [fuelType, setFuelType] = useState("Petrol");
  const [liters, setLiters] = useState("");
  const [pricePerLiter, setPricePerLiter] = useState("");

  useEffect(() => {
    setVehicles(getData("vehicles"));
    setFuelLogs(getData("fuelLogs"));
  }, []);

  const addFuelLog = () => {
    if (!selectedVehicleId || !fuelDate) return;
    const newLog = {
      id: Date.now(),
      vehicleId: selectedVehicleId,
      kmOrHours,
      fuelDate,
      fuelType,
      liters,
      pricePerLiter
    };
    const updated = [...fuelLogs, newLog];
    setFuelLogs(updated);
    setData("fuelLogs", updated);

    // Clear form
    setSelectedVehicleId("");
    setKmOrHours("");
    setFuelDate("");
    setFuelType("Petrol");
    setLiters("");
    setPricePerLiter("");
  };

  const deleteFuelLog = (id) => {
    if (window.confirm("Are you sure you want to delete this fuel record?")) {
      const updated = fuelLogs.filter(f => f.id !== id);
      setFuelLogs(updated);
      setData("fuelLogs", updated);
    }
  };

  const getVehicleName = (id) => vehicles.find(v => v.id === id)?.name || "-";

  const calculateCost = (log, index) => {
    if (!log.liters || !log.pricePerLiter) return "-";
    const vehicleLogs = fuelLogs
      .filter(f => f.vehicleId === log.vehicleId)
      .sort((a, b) => new Date(a.fuelDate) - new Date(b.fuelDate));
    const nextLog = vehicleLogs[index + 1];
    if (!nextLog) return "-";
    const diff = nextLog.kmOrHours - log.kmOrHours;
    if (diff <= 0) return "-";
    return ((log.liters / diff) * 100 * log.pricePerLiter).toFixed(2);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-2">Fuel Logs</h1>

      {/* Compact form above table */}
      <div className="flex flex-wrap gap-2 mb-4 items-end">
        <select
          className="border p-2 rounded"
          value={selectedVehicleId}
          onChange={(e) => setSelectedVehicleId(e.target.value)}
        >
          <option value="">Select Vehicle</option>
          {vehicles.map(v => (
            <option key={v.id} value={v.id}>{v.name}</option>
          ))}
        </select>
        <input
          placeholder="Km/Hours"
          type="number"
          className="border p-2 rounded"
          value={kmOrHours}
          onChange={(e) => setKmOrHours(e.target.value)}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={fuelDate}
          onChange={(e) => setFuelDate(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={fuelType}
          onChange={(e) => setFuelType(e.target.value)}
        >
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
        </select>
        <input
          placeholder="Liters"
          type="number"
          className="border p-2 rounded"
          value={liters}
          onChange={(e) => setLiters(e.target.value)}
        />
        <input
          placeholder="Price/Liter"
          type="number"
          className="border p-2 rounded"
          value={pricePerLiter}
          onChange={(e) => setPricePerLiter(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={addFuelLog}
        >
          Add
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse shadow-lg rounded-lg overflow-hidden">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-4 py-2">Vehicle</th>
              <th className="border px-4 py-2">Km/Hours</th>
              <th className="border px-4 py-2">Fuel Date</th>
              <th className="border px-4 py-2">Fuel Type</th>
              <th className="border px-4 py-2">Liters</th>
              <th className="border px-4 py-2">Price/Liter</th>
              <th className="border px-4 py-2">Cost</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {fuelLogs.map((f, index) => (
              <tr key={f.id} className="hover:bg-yellow-100 transition">
                <td className="border px-4 py-2">{getVehicleName(f.vehicleId)}</td>
                <td className="border px-4 py-2">{f.kmOrHours}</td>
                <td className="border px-4 py-2">{f.fuelDate}</td>
                <td className="border px-4 py-2">{f.fuelType}</td>
                <td className="border px-4 py-2">{f.liters}</td>
                <td className="border px-4 py-2">{f.pricePerLiter}</td>
                <td className="border px-4 py-2">{calculateCost(f, index)}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => deleteFuelLog(f.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
