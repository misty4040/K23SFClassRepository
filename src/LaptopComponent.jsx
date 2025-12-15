import React from "react";


class LaptopComponent extends React.Component {
    constructor(){
        super();    
        this.state = {
            brand: "Dell",
            processor: "i7",
            color: "Silver"
        };      
    }
    
  render() {
    return (
      <div>
        <h2>This is Laptop Class Component</h2>
        <h3>The laptop brand is {this.state.brand}</h3>
      </div>
    );
  }     
}

export default LaptopComponent;