/* FILE: src/App.js */
import React, { useState } from 'react';
import UserCard from './UserCard';

function App() {
  // 🟢 STATE: Counter starts at 0
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    // 🐞 BUG 2: Direct State Mutation
    // This updates the variable, but React DOES NOT know about it.
    // The UI will not refresh.
    setCount (count + 1) ; 
    console.log("Count is now:", count);
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>Debug Challenge App</h1>

      {/* ✅ FIX: Changed prop name from 'username' to 'name' to match component */}
<UserCard name="Paullette" />

      <div style={{ marginTop: '20px' }}>
        <h2>Clicks: {count}</h2>
        <button onClick={handleIncrement}>Increment</button>
      </div>
    </div>
  );
}

export default App;