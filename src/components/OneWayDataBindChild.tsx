import React from "react";
type TProps = {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
};
function OneWayDataBindChild({ count, setCount }: TProps) {
  return (
    <div>
      <button onClick={() => setCount((prev) => prev + 1)}>{count}</button>
    </div>
  );
}

export default OneWayDataBindChild;
