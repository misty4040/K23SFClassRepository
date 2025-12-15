import React, { Component } from 'react'

export default class ControlledComponent extends Component{

    constructor(){
        super();
        this.state = {
            firstname : '',
            lastname : '',
            review : ''
        }
    }

    // changefirstname = (e)=>{
    //     this.setState({firstname: e.target.value})
    // }

    // changelastname = (e)=>{
    //     this.setState({lastname: e.target.value})
    // }

    // changereview = (e)=>{
    //     this.setState({review: e.target.value})
    // }

    handleInput = (e)=>{
        const {name,value} = e.target;
        this.setState({
            [name] : value
        })
    
    }

    handleSubmit =(e)=>{
        alert(`welcome: ${this.state.firstname} ${this.state.lastname} and ${this.state.review}`)
        e.preventDefault();
    }

    render(){
        return(
            <div>
                <form action=""  onSubmit={this.handleSubmit}>
                    First Name:<input type="text" value={this.state.firstname} className='border-2 border-solid border-black' onChange={this.handleInput} name='firstname' />
                    <br />
                    Last Name<input type="text" name="lastname" id="" value={this.state.lastname} className='border-2 border-solid border-black' onChange={this.handleInput} />
                    <br />
                    Write review: <textarea name="review" id="" value={this.state.review} className='border-2 border-solid border-black' onChange={this.handleInput}></textarea>
                    <br />
                    <button>Submit</button>
                </form>
            </div>
        )
    }
}


