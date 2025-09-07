import { useState } from "react";
import { motion } from "framer-motion";
import { generateKey } from "./crypto";
import zxcvbn from "zxcvbn";

export default function LoginScreen({ onLogin }) {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    const result = zxcvbn(value);
    setStrength(result.score); // 0 to 4
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const key = await generateKey(password);
    onLogin(key);
  };

  const getStrengthColor = () => {
    switch (strength) {
      case 0:
        return "bg-red-500 w-1/5";
      case 1:
        return "bg-orange-500 w-2/5";
      case 2:
        return "bg-yellow-500 w-3/5";
      case 3:
        return "bg-green-400 w-4/5";
      case 4:
        return "bg-green-600 w-full";
      default:
        return "bg-gray-700 w-0";
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">
      <motion.form
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        onSubmit={handleSubmit}
        className="bg-gray-800 p-10 rounded-xl shadow-lg flex flex-col gap-4"
      >
        <h1 className="text-white text-2xl font-bold text-center">
          Enter Master Password
        </h1>
        <input
          type="password"
          value={password}
          onChange={handlePasswordChange}
          className="p-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none"
          placeholder="Master Password"
        />
        {/* Password Strength Meter */}
        <div className="h-2 w-full bg-gray-700 rounded mt-2">
          <div
            className={`h-2 rounded transition-all duration-300 ${getStrengthColor()}`}
          ></div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="bg-blue-600 text-white py-2 rounded-md font-bold"
        >
          Unlock Vault
        </motion.button>
      </motion.form>
    </div>
  );
}
