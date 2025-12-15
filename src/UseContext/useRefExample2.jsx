import React, { useState, useEffect, useRef } from "react";

const UseRefExample2 = () => {
  const [val, setVal] = useState("");

  const previousValue = useRef("");     // store previous input
  const renderCount = useRef(1);        // store number of renders

  useEffect(() => {
    previousValue.current = val;        // update previous value
    renderCount.current = renderCount.current + 1; // count renders
  });

  return (
    <div>
      <input
        type="text"
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />

      <h2>Current Value: {val}</h2>

      <h2>Previous Value: {previousValue.current}</h2>

      <h2>Render Count: {renderCount.current}</h2>
    </div>
  );
};

export default UseRefExample2;