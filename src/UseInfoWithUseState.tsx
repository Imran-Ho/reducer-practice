import React, { useState } from "react";

// user = {name:"akash",age:"0",hobbies:["football", "cricket"]}
function UseInfoWithUseState() {
  const [user, setUser] = useState({ name: "", age: "0", hobbies: [] });
  console.log(user);
  return (
    <div>
      <h2>this is not good practice for bulk amount of data</h2>
      <form action="">
        <input
          onChange={(event) => setUser({ ...user, name: event.target.value })}
          className="border border-purple-400 m-4 p-2"
          type="name"
          name="name"
          id="name"
          placeholder="name"
        />
        <input
          onChange={(event) => setUser({ ...user, age: event.target.value })}
          className="border border-purple-400 m-4 p-2"
          type="number"
          name="age"
          id="age"
          placeholder="age"
        />
        <input
          onBlur={(event) =>
            setUser({ ...user, hobbies: [...user.hobbies, event.target.value] })
          }
          className="border border-purple-400 m-4 p-2"
          type="text"
          name="hobbies"
          id="hobbies"
          placeholder="hobby"
        />
        <button className="btn btn-primary" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default UseInfoWithUseState;
