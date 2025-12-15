import React from "react";

class Counter extends React.Component {
//   constructor() {
//     super();
//     this.state = {
//       count: 0,
//     };
//   }

//   increment = () => {
//     this.setState({ count: this.state.count + 1 });
//   };

//   decrement = () => {
//     this.setState({ count: this.state.count - 1 });
//   };

//   render() {
//     return (
//       <div>
//         <h2>Counter: {this.state.count}</h2>
//         <button onClick={this.increment}>Increment</button>
//         <button onClick={this.decrement}>Decrement</button>
//       </div>
//     );
//   }         

constructor(){
    super();
    this.state={
        counter:0
    };
}

increment = ()=>{
    this.setState({counter:this.state.counter + 1});
}

decrement = ()=>{
    this.setState({counter : this.state.counter -1});
}
render(){
    return(
        <div>
            <h2>counter:{this.state.counter}</h2>
            <button onClick={this.increment}>+</button>
            <button onClick={this.decrement}>-</button>
        </div>
    )
}
}

export default Counter; 