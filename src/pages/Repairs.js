// src/pages/Repairs.js
import { useState, useEffect } from "react";
import { getData, setData } from "../localStorage";
import { FaTrash } from "react-icons/fa";

export default function Repairs() {
  const [vehicles, setVehicles] = useState([]);
  const [repairs, setRepairs] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [parts, setParts] = useState("");
  const [cost, setCost] = useState("");
  const [nextRepairDate, setNextRepairDate] = useState("");

  useEffect(() => {
    setVehicles(getData("vehicles"));
    setRepairs(getData("repairs"));
  }, []);

  const addRepair = () => {
    if (!selectedVehicleId || !date) return;
    const newRepair = {
      id: Date.now(),
      vehicleId: selectedVehicleId,
      date,
      description,
      parts,
      cost,
      nextRepairDate
    };
    const updated = [...repairs, newRepair];
    setRepairs(updated);
    setData("repairs", updated);
    // Clear form
    setSelectedVehicleId("");
    setDate("");
    setDescription("");
    setParts("");
    setCost("");
    setNextRepairDate("");
  };

  const deleteRepair = (id) => {
    if (window.confirm("Are you sure you want to delete this repair?")) {
      const updated = repairs.filter(r => r.id !== id);
      setRepairs(updated);
      setData("repairs", updated);
    }
  };

  const getVehicleName = (id) => vehicles.find(v => v.id === id)?.name || "-";

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-2">Repairs</h1>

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
          type="date"
          className="border p-2 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          placeholder="Description"
          className="border p-2 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          placeholder="Parts"
          className="border p-2 rounded"
          value={parts}
          onChange={(e) => setParts(e.target.value)}
        />
        <input
          placeholder="Cost"
          type="number"
          className="border p-2 rounded"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={nextRepairDate}
          onChange={(e) => setNextRepairDate(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={addRepair}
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
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Parts</th>
              <th className="border px-4 py-2">Cost</th>
              <th className="border px-4 py-2">Next Repair</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {repairs.map(r => (
              <tr key={r.id} className="hover:bg-yellow-100 transition">
                <td className="border px-4 py-2">{getVehicleName(r.vehicleId)}</td>
                <td className="border px-4 py-2">{r.date}</td>
                <td className="border px-4 py-2">{r.description}</td>
                <td className="border px-4 py-2">{r.parts}</td>
                <td className="border px-4 py-2">{r.cost}</td>
                <td className="border px-4 py-2">{r.nextRepairDate}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => deleteRepair(r.id)}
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
