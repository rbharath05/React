import { useEffect, useState } from 'react';
import './UseEffect.css'

function UseEffect(){

    const [user, setUser] = useState([]);
    let value;
    useEffect(()=>{
        fetch(`https://api.github.com/users/${value}`)
        .then(res=>res.json())
        .then(data=>setUser(data));
        console.log(user);
        
    },[user])

    function click(){
        value = document.getElementById("inp").value;

    }

    return(
        <>
            <div className="div1">
                <h1 className="head">GitHub User Finder</h1>
                <p className='para'>Search and explore GitHub profiles</p>
                <input type="text" id="inp" placeholder="Enter GitHub username..." className='input'/>
                <button className="btn" onClick={click}>Search</button>
            </div>
        </>
    )
}

export default UseEffect;