import { Link } from 'react-router-dom'

function Navbar(){
    return(
        <>
            <div className='navdiv'>
                <Link to="/" className='navchild'>Logo</Link>
                <Link to="/home" className='navchild'>Home</Link>
                <Link to="/contact" className='navchild'>Contact</Link>
                <Link to="favourite" className='navchild'>Favourite</Link>
                <input type='text' placeholder='Enter any movie name' className='input'/>
                <button className='searchbtn'> search </button>    
            </div>
        </>
    )
}

export default Navbar;