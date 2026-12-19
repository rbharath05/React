import { useState } from "react";

function AxiosPost(){
    const [update, setUpdate] = useState();

    return(
        <>
            <form onSubmit={access}>
                <label>Id:</label>
                <input type="number" id="id"/>
                <label>UserId:</label>
                <input type="number" id="uid"/>
                <label>Title:</label>
                <input type="text" id="title"/>
                <label>Body:</label>
                <input type="text" id="bd"/>
                <button>submit</button>
            </form>
        </>
    )

}