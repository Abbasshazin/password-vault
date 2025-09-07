import { useState } from "react";
import LoginScreen from "./LoginScreen";
import VaultScreen from "./VaultScreen";

function App() {
  const [key, setKey] = useState(null);

  return key ? (
    <VaultScreen cryptoKey={key} />
  ) : (
    <LoginScreen onLogin={setKey} />
  );
}

export default App;
