// name state age course

function Student(age,course, ...rest){
    return(
        <div>
            <h2>Student Component</h2>
            <p>name is {rest}
                 age is {age} 
                 course is {course}
                  belong to {rest.state}</p>
        </div>
    )           
}

export default Student; 

