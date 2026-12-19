import bike from './bike'
import './bike.css'

function BikeCards(){
    return(
        <>
        <h1>Bike Details</h1>
        <div className='div'>
        {
            bike.map((x,index)=>(
                <div key={index} className='container'>
                    <img src={x.image} className='img'/>
                    <p> <span style={{color:"red"}}>BikeName:</span> {x.name} </p>
                    <p> <span style={{color:"red"}}>BikeModel:</span> {x.model} </p>
                    <p> <span style={{color:"red"}}>Colour:</span> {x.color} </p>
                </div>
            ))
        }
        </div>
        </>
        
    )
}

export default BikeCards;