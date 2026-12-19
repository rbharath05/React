import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
function Products(){
    return(
        <>
        <div className="categories">
            <Link to="mobiles" className="prodchild">Mobiles</Link>
            <Link to="laptops" className="prodchild">Laptops</Link>
            <Link to="headphones" className="prodchild">Headphones</Link>
            <Link to="televisions" className="prodchild">Televisions</Link>

        </div>

        <Outlet/>
        </>
    )
}

export default Products;