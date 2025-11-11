import React, { useContext, useState, type FormEvent } from "react";
import { ContextProvide } from "../context/ContextProvider";

function ContextForm() {
  const { state, dispatch } = useContext(ContextProvide);
  const [task, setTask] = useState("");
  console.log(state);
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const userInfo = {
      id: Math.random().toString(36).substring(2, 7),
      title: task,
      isCompleted: false,
    };
    dispatch({ type: "addForm", payload: userInfo });
  };
  return (
    <div>
      <h2>Form built with contextAPI</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Task</label>
        <input
          onBlur={(e) => setTask(e.target.value)}
          className="border border-red-400 m-4 p-2"
          type="name"
          name="name"
          id="name"
          placeholder="name"
        />
        <button className="bg-blue-400">Submit</button>
      </form>
    </div>
  );
}

export default ContextForm;
