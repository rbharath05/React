import { useRef } from "react";

function UncontroledForm(){

    const nameRef = useRef();
    function data(event){
        event.preventDefault();
        console.log("Submitted");
        console.log(nameRef.current.value);
        
        event.target.reset();
    }

    return(
        <>
        <div>
            <form onSubmit={data}>
                    <label>Enter your name:</label>
                    <input type="text" ref={nameRef}/>
                    <br></br>
                    <br></br>
                    <label>Enter your phno:</label>
                    <input type="mobile" placeholder="Enter your mobile number" id="pn"/>
                    <br></br>
                    <br></br>
                    <label>Enter your address:</label>
                    <input type="text" placeholder="Enter your address" id="ad"/>
                    <br></br>
                    <br></br>
                    <button>submit</button>
            </form>
        </div>
        </>
    )
}

export default UncontroledForm;