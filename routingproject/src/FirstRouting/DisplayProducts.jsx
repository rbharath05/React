import { useParams, useSearchParams } from "react-router-dom";
import electronicsProducts from '../Data/datafile.js'

function DisplayProducts({cart, setCart }){

    const [searchparams] = useSearchParams([]);
    const val = searchparams.get('search');
    
    const {categoryname} = useParams();
    console.log(categoryname);
    
    
    let data = [];
    
    if(categoryname=="mobiles"){
        data = electronicsProducts.filter((x)=> x.category == "Mobiles")  
      
    }else if(categoryname=="laptops"){
        data = electronicsProducts.filter((x)=>x.category=="Laptops")
        
    }else if(categoryname=="headphones"){
        data = electronicsProducts.filter((x)=>x.category=="Headphones")
        
    }else if(categoryname=="televisions"){
        data = electronicsProducts.filter((x)=>x.category=="Televisions")
        
    }else{
        data=electronicsProducts;  
    }
    
    
    // console.log(data);
    
    if(val){
        data = data.filter((x) => 
            x.category.toLowerCase().includes(val.toLowerCase())) ||
            x.brand.toLowerCase().includes(val.toLowerCase()) ||
            x.category.toLowerCase().includes(val.toLowerCase()
        );
        
    }

    function cartitems(i){
        // To Check data id's  
        let obj = data.find((x)=> x.id==i);
        let exist=cart.some((c)=>c.id==obj.id);
    
        if(exist){
            alert("Product is already exists");
        
        }else{
            alert("Product is added");
            setCart([...cart,obj])   
        }
        console.log(cart);
        

        
    }

    if(data.length==0){
        <h1>Data Not Found!!!</h1>
    }
    
    return(
        <>
            <div id="p_container">

            {
                data.map((x)=>(
                    <div key={x.id} className="cards">
                        
                            <img src={x.image} className="imgstyle"/>
                            <h3 className="text">{x.brand}</h3>
                            <h3 className="text">{x.name}</h3>
                            <p className="prodpara"><span style={{backgroundColor: "red",width: "fit-content",}}>offer :</span> ₹{x.price}</p>
                            <button onClick={()=>{cartitems(x.id)}}>Add to cart</button>

                    </div>
                ))
            }
            </div>

        </>
    )
}

export default DisplayProducts;