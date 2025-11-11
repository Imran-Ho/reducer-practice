import React, { useReducer, type ChangeEvent } from "react";

type TAction = {
  type: string;
  payload: string;
};
const initialState = {
  name: "",
  age: "",
  hobbies: [] as string[],
};
const reducer = (currentState: typeof initialState, action: TAction) => {
  switch (action.type) {
    case "addName":
      return { ...currentState, name: action.payload };
    case "addAge":
      return { ...currentState, age: action.payload };
    case "addHobbies":
      return {
        ...currentState,
        hobbies: [...currentState.hobbies, action.payload],
      };

    default:
      return currentState;
  }
};

function UserInfoWithReducer() {
  // const [state, dispatch] = useReducer(function, value);
  const [state, dispatch] = useReducer(reducer, initialState);
  // console.log(state);
  const submitHandler = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(state);
  };
  return (
    <div>
      <h2>
        we can handle large amount of data using Reducer. useReducer is built in
        react after Redux
      </h2>

      <div>
        <form action="" onSubmit={submitHandler}>
          <input
            onChange={(e) =>
              dispatch({ type: "addName", payload: e.target.value })
            }
            className="border border-purple-400 m-4 p-2"
            type="name"
            name="name"
            id="name"
            placeholder="name"
          />
          <input
            onChange={(e) =>
              dispatch({ type: "addAge", payload: e.target.value })
            }
            className="border border-purple-400 m-4 p-2"
            type="number"
            name="age"
            id="age"
            placeholder="age"
          />
          <input
            onBlur={(e) =>
              dispatch({ type: "addHobbies", payload: e.target.value })
            }
            className="border border-purple-400 m-4 p-2"
            type="text"
            name="hobbies"
            id="hobbies"
            placeholder="hobby"
          />
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserInfoWithReducer;
