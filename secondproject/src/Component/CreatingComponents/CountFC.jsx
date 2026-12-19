import { useState } from "react";
function CountFC(){
    const [Count,setCount]=useState(0);
        function incre(){
            setCount(Count+1);
        }
        function decre(){
            if(Count>0){
                setCount(Count-1);
            }
        }
    return(
        <>
        <p>{Count}</p>
        <button onClick={incre}>+</button>
        <button onClick={decre}>-</button>
        </>
    )
}

export default CountFC;