import React, { useState } from "react";
import zxcvbn from "zxcvbn";

export default function LoginScreen({ onLogin }) {
  const [masterPassword, setMasterPassword] = useState("");
  const [score, setScore] = useState(0);

  const handleChange = (e) => {
    const val = e.target.value;
    setMasterPassword(val);

    const result = zxcvbn(val);
    setScore(result.score); // 0 to 4
  };

  const getColor = () => {
    switch (score) {
      case 0:
        return "bg-red-500";
      case 1:
        return "bg-orange-500";
      case 2:
        return "bg-yellow-500";
      case 3:
        return "bg-blue-500";
      case 4:
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold mb-6">🔑 Password Vault Login</h1>
      <input
        type="password"
        placeholder="Enter Master Password"
        value={masterPassword}
        onChange={handleChange}
        className="p-2 rounded bg-gray-800 mb-2 w-72 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />

      {/* Password Strength Bar */}
      <div className="w-72 h-2 rounded bg-gray-700 mb-4">
        <div
          className={`h-2 rounded ${getColor()} transition-all duration-300`}
          style={{ width: `${((score + 1) / 5) * 100}%` }}
        ></div>
      </div>

      <button
        onClick={() => onLogin(masterPassword)}
        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-bold w-72 transition transform hover:scale-105"
      >
        Login
      </button>
    </div>
  );
}
