function Cart({cart, setCart}){

    return(

        <>
            <div id="p_container">

            {
                cart.map((x)=>(
                    <div key={x.id} className="cards">
                        
                            <img src={x.image} className="imgstyle"/>
                            <h3 className="text">{x.brand}</h3>
                            <h3 className="text">{x.name}</h3>
                            <p className="prodpara"><span style={{backgroundColor: "red",width: "fit-content",}}>offer :</span> ₹{x.price}</p>

                    </div>
                ))
            }
            </div>
        </>
    )
}

export default Cart