import React, { useState } from "react";
import OneWayDataBindChild from "./OneWayDataBindChild";

function OneWayDataBind() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>
        React is one way data bind, if you declare any State in the parent
        component, you can use it in child component.
      </h1>
      <h2>it's called props drilling in react</h2>
      <div className="border border-red-400 p-4">
        <OneWayDataBindChild count={count} setCount={setCount} />
      </div>
    </div>
  );
}

export default OneWayDataBind;
