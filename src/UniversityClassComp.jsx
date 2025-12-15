import React from 'react';

class UniversityClassComp extends React.Component {
    render() {
      return (
        <div>
          <h2>This is University Class Component</h2>
          <h3>the university name is {this.props.name}</h3>
        </div>
      )
    }
}

export default UniversityClassComp;