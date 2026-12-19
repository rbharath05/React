import { useState } from "react";
import { useEffect } from "react";

function Fetching(){
    const [value,setValue] = useState([]);

// Using useState runs infinite loops
    // fetch('https://dummyjson.com/products?utm_source=chatgpt.com')
    // .then(res=>res.json())
    // .then(data=>setValue(data.products));
    // console.log('h');

// So we have to use useEffect
    useEffect(()=>{
        fetch('https://dummyjson.com/products?utm_source=chatgpt.com')
        .then(res=>res.json())
        .then(data=>setValue(data.products));
        console.log('h'); 
    },[]);


    return(
        <>
            {
                value.map((x)=>(
                    <div key={x.id}>
                        <p>{x.id}</p>
                        <p>{x.title}</p>
                    </div>
                ))
            }
        </>
    )



//UseEffect of three Syntax

    // const [dis, setDis] = useState("Hello");
    // const [count, setCount] = useState(0);
    // function mess(){
    //     setDis("thanks");
    // }
    // function click(){
    //     setCount(count+1);
    // }

    // useEffect(()=>{
    //     alert('heyyy')
    // },[count])

    // return(
    //     <>
    //     <p>{dis}</p>
    //     <button onClick={mess}>click</button>
    //     <p>{count}</p>
    //     <button onClick={click}>+</button>
    //     </>
    // )

}

export default Fetching;