import { useState,useEffect } from "react";
import UI from "./UI";

function List(){

    const [data, setData] = useState(() => {
        return JSON.parse(localStorage.getItem("students")) || [];
    });

    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(data));
    }, [data]);

    function change(event){
        event.preventDefault();

        let name = document.getElementById("stdname").value;
        let phno = document.getElementById("number").value;
        let em = document.getElementById("mail").value;

        if(name.value == ''){
            alert("Enter valid")
        }else{
        }
        let d = {
            name:name,
            phno:phno,
            em:em
        };
        

        console.log(d);
        setData([...data,d]);
        
        event.target.reset();
    }

    function del(i){
        const update = data.filter((x,index)=>index!=i);
        setData(update);
        
    }



    const tableStyle = {
        border: "1px solid black",
        borderCollapse: "collapse",
        width: "100%"
    };

    const cellStyle = {
        border: "1px solid black",
        padding: "10px",
        textAlign: "center"
    };
    

    return(
        <>
            <div>
                <form onSubmit={change}>
                    <label>StudentName:</label>
                    <input type="text" id="stdname" required/>
                    <br/><br/>
                    <label>Mobile:</label>
                    <input type="number" id="number" required/>
                    <br/><br/>
                    <label>Email:</label>
                    <input type="email" id="mail" required/>
                    <br/><br/>
                    <button type="submit">submit</button>
                </form>

            </div>
            <br></br>
            <br></br>
        {
            data.length > 0 && (
            <table style={tableStyle}>
                <thead>
                    <tr>
                        <th style={cellStyle}>srno</th>
                        <th style={cellStyle}>Student name</th>
                        <th style={cellStyle}>Mobile number</th>
                        <th style={cellStyle}>Email</th>
                        <th style={cellStyle}>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((x,index)=>(
                            <tr key={index}>
                                <td style={cellStyle}>{index+1}</td>
                                <td style={cellStyle}>{x.name}</td>
                                <td style={cellStyle}>{x.phno}</td>
                                <td style={cellStyle}>{x.em}</td>
                                <button style={cellStyle} onClick={()=>{del(index)}}>delete</button>
                            </tr>
                        ))
                    }
                    </tbody>
                </table>
            )
        }

        <UI/>
        </>
    )
}

export default List;