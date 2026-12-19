import './Navbar.css';
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
function Navbar(){

    const navigate =  useNavigate();
    function change(){
        let s = document.getElementById("productname").value;
        navigate(`/products?search=${s}`)
        console.log(s);
    }
    

    return(
        <>
        <div>
            <nav className='navbar'>
                <div className='navparent'>
                    <Link to="/home" className='navchild'>Home</Link>
                    <Link to="/about" className='navchild'>About</Link>
                    <Link to="/products" className='navchild'>Products</Link>
                    <Link to="/contact" className='navchild'>Contact</Link>
                    <Link to="/cart" className='navchild'>Cart</Link>
                    <input type='text' placeholder='Enter product name' id='productname'></input>
                    <button onClick={change}>search</button>

                </div>
            </nav>
        </div>

        </>
    )   
}

export default Navbar;