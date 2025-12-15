import React from 'react'
const UncontrolledComponent =()=>{
    const Ref1 = useRef(null);
    const Ref2 = useRef(null);
     
    const handleSubmit =(e)=>{
        alert("Welcome ${Ref1.current.value} ${Ref2.current.value}");
        console.log(Ref1.current.value);
        console.log(Ref2.current.value);
        e.preventDefault();
    }

    return (
        <div>
        <form onSubmit={handleSubmit}>
        First Name<input type="text" classname="border-2 border solid border-black" ref={Ref1}/><br></br>
        Last Name<input type="text" classname="border-2 border solid border-black" ref={Ref2}/><br></br>
        <button>Submit Form</button>
        </form>
        </div>
    )

}
export default UncontrolledComponent;