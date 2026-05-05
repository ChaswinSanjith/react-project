
import React, { useState } from "react";
import "./styles.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="card">
        <h1>Counter App</h1>

        <h2 className="count">{count}</h2>

        {count === 0 && <p className="warning">Minimum limit reached</p>}

        <div className="btn-group">
          <button className="btn green" onClick={() => setCount(count + 1)}>
            + Increment
          </button>

          <button
            className="btn red"
            onClick={() => count > 0 && setCount(count - 1)}
          >
            - Decrement
          </button>

          <button className="btn gray" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
