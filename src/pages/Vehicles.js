// src/pages/Vehicles.js
import { useState, useEffect } from "react";
import { getData, setData } from "../localStorage";
import { FaTrash, FaInfoCircle } from "react-icons/fa";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("Car");
  const [newVehicleInfo, setNewVehicleInfo] = useState({
    licensePlate: "",
    vin: "",
    displacement: "",
    horsepower: ""
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editInfo, setEditInfo] = useState({});
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setVehicles(getData("vehicles"));
  }, []);

  // Add new vehicle with info
  const addVehicle = () => {
    if (!name) return;
    const newVehicle = {
      id: Date.now(),
      name,
      type,
      info: { ...newVehicleInfo }
    };
    const updated = [...vehicles, newVehicle];
    setVehicles(updated);
    setData("vehicles", updated);
    // Clear form
    setName("");
    setType("Car");
    setNewVehicleInfo({ licensePlate: "", vin: "", displacement: "", horsepower: "" });
  };

  // Delete vehicle and related records
  const deleteVehicle = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this vehicle and all related records?"
      )
    ) {
      const updatedVehicles = vehicles.filter(v => v.id !== id);
      setVehicles(updatedVehicles);
      setData("vehicles", updatedVehicles);

      const updatedRepairs = getData("repairs").filter(r => r.vehicleId !== id);
      setData("repairs", updatedRepairs);

      const updatedFuelLogs = getData("fuelLogs").filter(f => f.vehicleId !== id);
      setData("fuelLogs", updatedFuelLogs);
    }
  };

  const openInfoModal = (vehicle) => {
    setSelectedVehicle(vehicle);
    setEditInfo(vehicle.info || {});
    setIsEditing(false);
    setModalOpen(true);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setTimeout(() => setModalOpen(false), 200);
  };

  const saveEditInfo = () => {
    const updatedVehicles = vehicles.map(v =>
      v.id === selectedVehicle.id ? { ...v, info: editInfo } : v
    );
    setVehicles(updatedVehicles);
    setData("vehicles", updatedVehicles);
    setSelectedVehicle({ ...selectedVehicle, info: editInfo });
    setIsEditing(false);
  };

  const rowColor = (type) => type === "Car" ? "bg-blue-100" : "bg-green-100";

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Add Vehicle</h1>

      {/* Add Vehicle Form */}
      <div className="flex flex-col space-y-2 mb-4">
        <div className="flex space-x-2 flex-wrap">
          <input
            className="border p-2 rounded flex-1"
            placeholder="Vehicle Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select
            className="border p-2 rounded"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="Car">Car</option>
            <option value="Agricultural">Agricultural Machine</option>
          </select>
        </div>

        <div className="flex space-x-2 flex-wrap">
          <input
            className="border p-2 rounded flex-1"
            placeholder="License Plate"
            value={newVehicleInfo.licensePlate}
            onChange={(e) => setNewVehicleInfo({ ...newVehicleInfo, licensePlate: e.target.value })}
          />
          <input
            className="border p-2 rounded flex-1"
            placeholder="VIN Number"
            value={newVehicleInfo.vin}
            onChange={(e) => setNewVehicleInfo({ ...newVehicleInfo, vin: e.target.value })}
          />
        </div>

        <div className="flex space-x-2 flex-wrap">
          <input
            className="border p-2 rounded flex-1"
            placeholder="Engine Displacement (cc)"
            type="number"
            value={newVehicleInfo.displacement}
            onChange={(e) => setNewVehicleInfo({ ...newVehicleInfo, displacement: e.target.value })}
          />
          <input
            className="border p-2 rounded flex-1"
            placeholder="Horsepower"
            type="number"
            value={newVehicleInfo.horsepower}
            onChange={(e) => setNewVehicleInfo({ ...newVehicleInfo, horsepower: e.target.value })}
          />
        </div>

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-32"
          onClick={addVehicle}
        >
          Add Vehicle
        </button>
      </div>

      {/* Vehicles Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse shadow-lg rounded-lg overflow-hidden">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-4 py-2 text-left">Name</th>
              <th className="border px-4 py-2 text-left">Type</th>
              <th className="border px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => (
              <tr
                key={v.id}
                className={`${rowColor(v.type)} hover:bg-yellow-200 transition cursor-pointer`}
              >
                <td className="border px-4 py-2">{v.name}</td>
                <td className="border px-4 py-2">{v.type}</td>
                <td className="border px-4 py-2 flex space-x-2">
                  <button
                    onClick={() => openInfoModal(v)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <FaInfoCircle />
                  </button>
                  <button
                    onClick={() => deleteVehicle(v.id)}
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

      {/* Info Modal */}
      {modalOpen && selectedVehicle && (
        <div className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-200 ${showModal ? 'opacity-100' : 'opacity-0'}`}>
          <div className={`bg-white p-6 rounded shadow-lg w-96 relative transform transition-all duration-200 ${showModal ? 'scale-100' : 'scale-90'}`}>
            {/* Close X */}
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded hover:bg-red-600 transition"
            >
              <span className="text-black font-bold hover:text-white text-lg">×</span>
            </button>

            <h2 className="text-xl font-bold mb-4">Vehicle Info</h2>

            {!isEditing ? (
              <div className="flex flex-col space-y-2">
                <p><strong>License Plate:</strong> {selectedVehicle.info?.licensePlate || "-"}</p>
                <p><strong>VIN Number:</strong> {selectedVehicle.info?.vin || "-"}</p>
                <p><strong>Engine Displacement (cc):</strong> {selectedVehicle.info?.displacement || "-"}</p>
                <p><strong>Horsepower:</strong> {selectedVehicle.info?.horsepower || "-"}</p>

                <div className="flex justify-end space-x-2 mt-4">
                  <button
                    className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                    onClick={() => setIsEditing(true)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                    onClick={closeModal}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col space-y-2">
                <input
                  className="border p-2 rounded"
                  placeholder="License Plate"
                  value={editInfo.licensePlate}
                  onChange={e => setEditInfo({ ...editInfo, licensePlate: e.target.value })}
                />
                <input
                  className="border p-2 rounded"
                  placeholder="VIN Number"
                  value={editInfo.vin}
                  onChange={e => setEditInfo({ ...editInfo, vin: e.target.value })}
                />
                <input
                  className="border p-2 rounded"
                  placeholder="Engine Displacement (cc)"
                  type="number"
                  value={editInfo.displacement}
                  onChange={e => setEditInfo({ ...editInfo, displacement: e.target.value })}
                />
                <input
                  className="border p-2 rounded"
                  placeholder="Horsepower"
                  type="number"
                  value={editInfo.horsepower}
                  onChange={e => setEditInfo({ ...editInfo, horsepower: e.target.value })}
                />

                <div className="flex justify-end space-x-2 mt-4">
                  <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    onClick={saveEditInfo}
                  >
                    Save
                  </button>
                  <button
                    className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
