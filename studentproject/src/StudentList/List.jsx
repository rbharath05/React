import { useState } from "react";

function List(){

    const [data, setData] = useState([]);

    function change(event){
        event.preventDefault();

        let name = document.getElementById("stdname").value;
        let phno = document.getElementById("number").value;
        let em = document.getElementById("mail").value;

        let d = {
            name:name,
            phno:phno,
            em:em
        };

        console.log(d);
        setData([...data,d]);
        
        
        
        event.target.reset();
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
                    <input type="text" id="stdname"/>
                    <br/><br/>
                    <label>Mobile:</label>
                    <input type="number" id="number"/>
                    <br/><br/>
                    <label>Email:</label>
                    <input type="email" id="mail"/>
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
                            </tr>
                        ))
                    }
                    </tbody>
                </table>
            )
        }
        </>
    )
}

export default List;