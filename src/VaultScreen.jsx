import { useState, useEffect, useRef } from "react";
import { encryptData, decryptData } from "./crypto";
import { motion, AnimatePresence } from "framer-motion";

const SESSION_DURATION = 5 * 60 * 1000; // 5 minutes

export default function VaultScreen({ cryptoKey, onLogout }) {
  const [entries, setEntries] = useState([]);
  const [site, setSite] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [search, setSearch] = useState("");
  const [timeLeft, setTimeLeft] = useState(SESSION_DURATION);
  const timerRef = useRef(null);

  // Load vault from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("vault");
    if (stored) {
      decryptData(stored, cryptoKey).then(setEntries);
    }
  }, [cryptoKey]);

  // Session timer with activity reset
  useEffect(() => {
    const resetTimer = () => {
      clearTimeout(timerRef.current);
      setTimeLeft(SESSION_DURATION);
      timerRef.current = setTimeout(() => {
        alert("Session expired! Logging out...");
        onLogout();
      }, SESSION_DURATION);
    };

    // Reset on user activity
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);

    // Auto-lock on tab blur
    const handleVisibilityChange = () => {
      if (document.hidden) {
        alert("Tab switched or minimized. Logging out for security.");
        onLogout();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Countdown interval for progress bar
    const interval = setInterval(() => {
      setTimeLeft(prev => Math.max(prev - 1000, 0));
    }, 1000);

    resetTimer(); // Start timer initially

    return () => {
      clearTimeout(timerRef.current);
      clearInterval(interval);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [onLogout]);

  const addEntry = async () => {
    if (!site || !username || !password) {
      alert("All fields are required!");
      return;
    }
    const newEntries = [...entries, { site, username, password }];
    setEntries(newEntries);
    localStorage.setItem("vault", await encryptData(newEntries, cryptoKey));
    setSite("");
    setUsername("");
    setPassword("");
    setTimeLeft(SESSION_DURATION); // reset timer after action
  };

  const deleteEntry = async (index) => {
    const newEntries = entries.filter((_, i) => i !== index);
    setEntries(newEntries);
    localStorage.setItem("vault", await encryptData(newEntries, cryptoKey));
    setTimeLeft(SESSION_DURATION); // reset timer after action
  };

  const filteredEntries = entries.filter(e =>
    e.site.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 md:p-10 bg-gray-900 min-h-screen text-white">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold">🔑 Password Vault</h1>
        <div className="flex items-center gap-4">
          <input
            placeholder="Search by site..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-2 rounded bg-gray-800 text-white"
          />
          <button
            onClick={onLogout}
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Session Timer Bar */}
      <div className="w-full h-2 bg-gray-700 rounded mb-4">
        <div
          className="h-2 bg-blue-500 rounded transition-all"
          style={{ width: `${(timeLeft / SESSION_DURATION) * 100}%` }}
        />
      </div>

      {/* Add Entry Form */}
      <div className="flex flex-col md:flex-row gap-2 mb-6">
        <input
          placeholder="Site"
          value={site}
          onChange={(e) => setSite(e.target.value)}
          className="p-2 rounded bg-gray-800 flex-1"
        />
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="p-2 rounded bg-gray-800 flex-1"
        />
        <input
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 rounded bg-gray-800 flex-1"
        />
        <button
          onClick={addEntry}
          className="bg-blue-600 px-4 py-2 rounded font-bold hover:bg-blue-700 transition"
        >
          Add
        </button>
      </div>

      {/* Vault Entries */}
      <div className="flex flex-col gap-2">
        <AnimatePresence>
          {filteredEntries.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
              className="flex justify-between bg-gray-800 p-2 rounded hover:bg-gray-700 transition"
            >
              <div>
                <p><b>Site:</b> {e.site}</p>
                <p><b>User:</b> {e.username}</p>
                <p><b>Password:</b> {e.password}</p>
              </div>
              <button
                onClick={() => deleteEntry(i)}
                className="bg-red-600 px-2 rounded hover:bg-red-700 transition"
              >
                Delete
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
