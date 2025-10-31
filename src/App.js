import React from "react";
import "./App.css"; // ✅ Correct path (App.css is in the same folder)
import Password from "./pages/Password"; // ✅ Import your Password page

function App() {
  return (
    <div className="App">
      {/* Render your Password Strength Checker component */}
      <Password />
    </div>
  );
}

export default App;
