

import React from 'react';

class dashboard extends React.Component {

    constructor(){
        super();
        this.state={
            color: "red",
            type:"D1"
        };
    };
    
    newfunct()=>{
        this.setState({color:"blue", type:"D2"});
    };
    render() {
      return (
        <div>
          <h2>this is dashboard class Component
            it is of type {this.state.type} and color is {this.state.color}
          </h2>
          <button onClick={this.newfunct}>change property</button>
          
        </div>
      )
    }
}




class University extends React.Component {

    render(){
         return(
            <div>
                <h1>hello</h1>
            </div>
         )
    }

}


class Student extends React.Component {
    render() {
      return (
        <div>
          <h2>this is student class Component</h2>
          <University/>
        </div>
      )
    }
}


export default University;