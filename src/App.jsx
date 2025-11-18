import React, { useState } from "react";
import "./App.css"; // CSS alag file me ho ya style tag me

const App = () => {
  const [num, setNum] = useState(0);

  return (
    <div className="container">
      <h2>React Counter App</h2>
      <h1 className="counter">{num}</h1>
      <div className="button-group">
        <button className="btn increase" onClick={() => setNum(num + 1)}>
          +1
        </button>
        <button className="btn decrease" onClick={() => setNum(num - 1)}>
          -1
        </button>
        <button className="btn increase5" onClick={() => setNum(num + 5)}>
          +5
        </button>
        <button className="btn reset" onClick={() => setNum(0)}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default App;
