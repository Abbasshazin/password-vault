import React, { useState } from "react";
import LoginScreen from "./LoginScreen";
import VaultScreen from "./VaultScreen";

export default function App() {
  const [masterKey, setMasterKey] = useState(null);

  const handleLogin = (key) => {
    setMasterKey(key);
  };

  const handleLogout = () => {
    setMasterKey(null);
  };

  return (
    <>
      {!masterKey ? (
        <LoginScreen onLogin={handleLogin} />
      ) : (
        <VaultScreen masterKey={masterKey} onLogout={handleLogout} />
      )}
    </>
  );
}
