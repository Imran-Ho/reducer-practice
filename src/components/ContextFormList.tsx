import React, { useContext } from "react";
import { ContextProvide } from "../context/ContextProvider";
type TInitialState = {
  id: string;
  title: string;
  isCompleted: boolean;
};
function ContextFormList() {
  const { state, dispatch } = useContext(ContextProvide);
  return (
    <div>
      {state.map((item: TInitialState) => (
        <p
          className={`cursor-pointer ${item.isCompleted ? "line-through" : ""}`}
          onClick={() => dispatch({ type: "taskComplete", payload: item.id })}
        >
          {item.title}
        </p>
      ))}
    </div>
  );
}

export default ContextFormList;
