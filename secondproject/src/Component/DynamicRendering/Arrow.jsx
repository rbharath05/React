function Arrow(){
    // let btn = document.getElementById("btn");

    function click(){
        alert("Welcome Bharath");
    }

    return(

        <>
        <button onClick={()=>{alert("Welcome")}}>click!</button>
        
        <button onClick={click}>Click</button>
        </>

        
    )
}
export default Arrow