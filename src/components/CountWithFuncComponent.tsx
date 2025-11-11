import React, { useState } from "react";

function CountWithFuncComponent() {
  const [count, setCount] = useState(0);
  return (
    <>
      <div>
        We can make a stateless function into statefull function using react
        hook
      </div>
      <button onClick={() => setCount((prev) => prev + 1)}>{count}</button>
    </>
  );
}

export default CountWithFuncComponent;
