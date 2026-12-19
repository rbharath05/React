// let car = {
//     name: "BMW",
//     model: "M5",
//     price : "5cr",
//     topspeed : 350,
//     color : "Green"
// };

// let arr = ["Bharath","Chaitu","Surya","Lucky"];

import './DynamicRendering.css';
let arrobj = [{car:"BMW",model:"M4"},{car:"BMW",model:"M4"},{car:"BMW",model:"M4"},{car:"BMW",model:"M4"}];

function DynamicRendering(){
    return(
        <>
        <h1>Hello</h1>
        {/* <p>Car name is {car.name} model is {car.model} price is {car.price} , topspeed {car.topspeed} and color is {car.color}</p> */}
        
        {/* <p>{arr[1]}</p> */}

        {/* <ol>
            <li> {arr[0]} </li>
            <li> {arr[1]} </li>
            <li> {arr[2]} </li>
            <li> {arr[3]} </li>
        </ol> */}

{/* Dynamic Rendering using map function */}
        {/* <ol>
            {
                arr.map((temp)=>(
                    <li>{temp}</li>
                ))
            }
        </ol> */}

        <ol>
            {
                arrobj.map((x, index)=>(
                    <li key={index}>
                        <div className="container">
                            <p> {x.car} </p>
                            <p> {x.model} </p>
                        </div>
                    </li>
                ))
            }
        </ol>

        </>
    )
}

export default DynamicRendering;