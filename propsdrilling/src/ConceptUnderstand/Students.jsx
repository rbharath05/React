import { useContext } from "react"
import { context } from "../App"
function Students(props){
    let message = useContext(context);
    return(
        <>
            <p>{message}</p>
            {/* <p>{props.m3} {props.d3}</p> */}
        </>
    )
}

export default Students