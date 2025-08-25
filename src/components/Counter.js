import React, { Component } from "react";

class Counter extends Component {
  constructor(props) {
    super(props);
    // initial state
    this.state = {
      count: 0,
    };
  }

  // Increment handler
  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  // Decrement handler
  handleDecrement = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Count: {this.state.count}</h1>
        <button onClick={this.handleIncrement}>Increment</button>
        <button onClick={this.handleDecrement} style={{ marginLeft: "10px" }}>
          Decrement
        </button>
      </div>
    );
  }
}

export default Counter;
