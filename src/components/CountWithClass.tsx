import React from "react";

class CountWithClassComponent extends React.Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
  }
  render() {
    console.log(this);
    const { count } = this.state;
    return (
        <>
        <div>As it is a Class component, it inherits state from react.</div>
      <button onClick={() => this.setState({ count: count + 1 })}>
        {count}
      </button>
        </>
    );
  }
}
export default CountWithClassComponent;
