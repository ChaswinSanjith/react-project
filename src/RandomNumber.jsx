import React, { useState } from "react";
import "./styles.css";

function RandomNumber() {
  const [number, setNumber] = useState(null);

  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🎲 Random Generator</h1>

        {number === null ? (
          <p className="info">No number generated yet</p>
        ) : (
          <h2 className="count">{number}</h2>
        )}

        <button className="btn blue" onClick={generateNumber}>
          Generate Number
        </button>
      </div>
    </div>
  );
}

export default RandomNumber;