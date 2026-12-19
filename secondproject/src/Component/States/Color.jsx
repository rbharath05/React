function Color(){
    function clk(){
        let a = document.getElementById("col").value;
        console.log(a);
        document.body.style.backgroundColor=a;

    }
    return(
        <>
        <input type="color" id="col"/>
        <button onClick={clk}>Submit</button>
        </>
    )
}


export default Color;