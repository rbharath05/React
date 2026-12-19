import { useState } from "react";

function ToDo(){

    const [taskadd, setAdd] = useState([]);
    const [input, setInput] =useState("");
    function submit(){
        let inp = document.getElementById("input").value;
        let date = new Date().toLocaleDateString();
        let time = new Date().toLocaleTimeString();
        setInput(inp);
        console.log(inp);
        
        let task = {
            inp:inp,
            date:date,
            time:time
        }
        setAdd([...taskadd,task]);
        // console.log(taskadd);    
    }

    function delbtn(i){
        const updateddata = taskadd.filter((x,index)=>index!=i);
        setAdd(updateddata);
        console.log(updateddata);    
    }


    return(
        <>
            <div>
                <input type="text" id="input"/>
                <button onClick={submit}>submit</button>
            </div>

            <table>
                <tbody>
                        {
                            taskadd.map((x,index)=>(
                                <tr key={index}>
                                    <td>{x.inp}</td>
                                    <td>{x.date}</td>
                                    <td>{x.time}</td>
                                    <td><button onClick={()=>{delbtn(index)}}>delete</button></td>
                                </tr>
                            ))
                        }
                </tbody>
            </table>
            
        </>
    )
}

export default ToDo;