import Food from "./Food";

const style1={
    color: "blue",
    backgroundColor: "gray",
    border: "4px double black",
    borderRadius: "15px",
    padding: "10px",
    textAlign: "center" ,
   


};

function Comp1() {
    return (
        <div style={style1}>
            <h2>My FAV FOOD</h2>
            <Food name="Pizza" type="Italian" bg="lightpink"/>
            <Food name="Noodles" type="chines]" bg="lightblue" />
            <Food name="pav bhajii" type="Indian" bg = "lightyellow"/>
        </div>
    )
}

export default Comp1;   