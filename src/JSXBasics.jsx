
function calculateWeight(weight){
    return weight*2.2;
}



function JSXbasics(){
    const x = 5+5;
    const y = "myclass";
    const tv ={
        brand: "samsung",
        price: 50000,
        country: "India"
    };

    const style ={
        color:"orange",
        backgroundColor:"black",
    
    }
   
    function showalert(){
        console.log("ALERT");   
    }
    return(
        <div className={y}>
           
            <h1>i have alculated {5*10}</h1>
            <h1>the sum is :{x}</h1>
            <h2>the calculation of weight is {calculateWeight(5)}</h2>
            <h2>the brand of tv is {tv.brand} and price of tv is : {tv.price}</h2>
            <button className="" onClick={showalert}>click</button>

            <div>
                <h2>im child divxz</h2>
            </div>
        </div>
    )
}