import { useNavigate } from "react-router-dom";
function Error(){
    const navigate = useNavigate();
    return(
        <>
        <div>
            <p>404!!! Error Occurs</p>
            <button onClick={()=>{navigate("/")}}>go back</button>
        </div>
        </>
    )
}

export default Error;