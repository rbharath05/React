import { useState } from "react";

function TodoPrac(){

//Using useState
    const [addtask, setTask] = useState([]);

//JS
    function submit(){
        let task = document.getElementById("input").value;
        let date = new Date().toLocaleDateString();
        let time = new Date().toLocaleTimeString();
        console.log(task);
        let t = {
            task:task,
            date:date,
            time:time
        };
        console.log(t);
        setTask([...addtask,t]);    
    }

//using filter to update real array
    function del(i){
        const update = addtask.filter((x,index)=>index!=i);
        setTask(update);
        
    }
    
//HTML
    return(
        <>
            <div>
                <input type="text" id="input"/>
                <button onClick={submit}>submit</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <td>Sr.no</td>
                        <td>Name</td>
                        <td>Date</td>
                        <td>Time</td>
                        <td>Delete</td>
                    </tr>
                </thead>
                <tbody>
                        {
                            addtask.map((x,index)=>(
                                <tr key={index}>
                                    <td>{index+1}</td>
                                    <td>{x.task}</td>
                                    <td>{x.date}</td>
                                    <td>{x.time}</td>
                                    <td><button onClick={()=>{del(index)}}>delete</button></td>
                                </tr>
                            ))
                        }
                </tbody>
            </table>
        </>
//Using Map for Dynamic rendering
    )
}

export default TodoPrac;