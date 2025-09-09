import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiEye, FiEyeOff, FiTrash2, FiCopy } from "react-icons/fi";

export default function VaultScreen({ masterKey, onLogout }) {
  const [site, setSite] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [entries, setEntries] = useState([]);
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  // Load entries for this master password
  useEffect(() => {
    const saved = localStorage.getItem(masterKey);
    setEntries(saved ? JSON.parse(saved) : []);
  }, [masterKey]);

  const saveEntries = (updated) => {
    localStorage.setItem(masterKey, JSON.stringify(updated));
  };

  const addEntry = () => {
    if (!site || !username || !password) return;

    const updated = [...entries, { site, username, password }];
    setEntries(updated);
    saveEntries(updated);

    setSite("");
    setUsername("");
    setPassword("");
  };

  const deleteEntry = (index) => {
    const updated = entries.filter((_, i) => i !== index);
    setEntries(updated);
    saveEntries(updated);

    setVisiblePasswords((prev) => {
      const updatedVis = { ...prev };
      delete updatedVis[index];
      return updatedVis;
    });
  };

  const toggleVisibility = (index) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const copyPassword = (password) => {
    navigator.clipboard.writeText(password);
    alert("Password copied to clipboard!");
  };

  // Filter entries based on search query
  const filteredEntries = entries.filter(
    (entry) =>
      entry.site.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Function to highlight search matches
  const highlightMatch = (text) => {
    if (!searchQuery) return text;
    const regex = new RegExp(`(${searchQuery})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="bg-yellow-500 text-gray-900 px-1 rounded">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 sticky top-0 bg-gray-900 z-10">
        <h1 className="text-3xl font-bold">🔑 Password Vault</h1>
        <button
          onClick={onLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition transform hover:scale-105"
        >
          Logout
        </button>
      </div>

      {/* Add new entry */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4">Add New Entry</h2>
        <input
          placeholder="Site"
          value={site}
          onChange={(e) => setSite(e.target.value)}
          className="w-full p-2 mb-2 rounded bg-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 mb-2 rounded bg-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <input
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-2 rounded bg-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <button
          onClick={addEntry}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 py-2 rounded transition transform hover:scale-105"
        >
          ➕ Add Entry
        </button>
      </div>

      {/* Search bar */}
      <div className="mb-6">
        <input
          placeholder="Search by site or username..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      {/* Stored entries */}
      <h2 className="text-xl font-semibold mb-4">Stored Entries</h2>

      {filteredEntries.length === 0 ? (
        <div className="text-center text-gray-400 mt-10">
          <p>No entries found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredEntries.map((entry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="bg-gradient-to-r from-gray-800 to-gray-700 p-4 rounded-xl shadow-md flex flex-col justify-between transition transform hover:scale-105"
              >
                <div className="mb-2">
                  <p className="font-semibold">{highlightMatch(entry.site)}</p>
                  <p className="text-sm text-gray-400">{highlightMatch(entry.username)}</p>
                  <p className="text-sm text-gray-200">
                    {visiblePasswords[i] ? entry.password : "••••••••"}
                  </p>
                </div>
                <div className="flex justify-between mt-2">
                  <button
                    onClick={() => toggleVisibility(i)}
                    className="bg-yellow-500 hover:bg-yellow-600 p-2 rounded transition transform hover:scale-105 flex items-center gap-1"
                  >
                    {visiblePasswords[i] ? <FiEyeOff /> : <FiEye />}
                    {visiblePasswords[i] ? "Hide" : "Show"}
                  </button>
                  <button
                    onClick={() => copyPassword(entry.password)}
                    className="bg-blue-500 hover:bg-blue-600 p-2 rounded transition transform hover:scale-105 flex items-center gap-1"
                  >
                    <FiCopy /> Copy
                  </button>
                  <button
                    onClick={() => deleteEntry(i)}
                    className="bg-red-500 hover:bg-red-600 p-2 rounded transition transform hover:scale-105 flex items-center gap-1"
                  >
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
