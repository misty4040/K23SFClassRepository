


function Food(props){

    const mystyle = {
        color: 'purple',
        backgroundColor: props.bg,
        border: '1px solid blue',
        borderRadius: '10px',
        padding: '10px',
        textAlign: 'center'
    
    };


    return(
        <div style={mystyle}>
            <p>{props.name}</p>
            <p>{props.type}</p>
        </div>
    )
}

export default Food;