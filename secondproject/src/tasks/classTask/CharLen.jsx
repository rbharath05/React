import { useState } from "react";

function CharLen(){
    const [len, setLen] = useState(0);

    function clk(){
        let a = document.getElementById("name").value.length;
        setLen(a)
        

    }

    return(
        <>
        <input type="text" id="name"/>
        <button onClick={clk}>submit</button>
        <p>The of this name is {len}</p>
        </>
    )
}


export default CharLen;