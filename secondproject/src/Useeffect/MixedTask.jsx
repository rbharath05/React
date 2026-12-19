import { useEffect, useState } from "react";


function MixedTask(){

    const [size, setSize] = useState(window.innerWidth);

    useEffect(()=>{
        window.addEventListener("resize", change);
        
        return()=>{
            window.removeEventListener("resize", change);
        }
    });

    function change(){
        setSize(window.innerWidth);
    }

    return (
        <>
            <div>
                <h2>{size}px</h2>
            </div>
        </>
    )
}

export default MixedTask