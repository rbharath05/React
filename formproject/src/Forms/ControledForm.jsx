import { useState } from "react"

function ControledForm(){
    const [name,setName] = useState('');
    const [phn, setPhn] = useState();
    const [addr, setAddr] = useState('');

    function click(event){
        event.preventDefault();

        let user = document.getElementById("un").value;
        let phno = document.getElementById("pn").value;
        let addr = document.getElementById("ad").value;

        
        setName(...user);
        setPhn(...phno);
        setAddr(...addr);
        
        console.log(user,phno,addr);

        event.target.reset();

    }

    return(
        <>
            <div>
                <form onSubmit={click}>
                    <label>Enter your name:</label>
                    <input type="text" placeholder="Enter your name" id="un"  onChange={(event)=>{}}/>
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

export default ControledForm