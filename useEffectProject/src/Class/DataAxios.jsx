import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function DataAxios(){
    const [user,setUser] = useState([]);
    useEffect(()=>{
        axios.get("https://api.testingapis.com/api/Posts/user/101")
        .then(res=>setUser(res.data))
    },[])

    return(
        <div>
            {
                user.map((x)=>(
                    <div key={x.id}>
                        <p>{x.userId}</p>
                        <p>{x.title}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default DataAxios;
