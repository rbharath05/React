import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
function Home(){
    return(
        <>
            <div className="homeparent">
                <Link to="animes" className="homechild">Animes</Link>
                <Link to="movies" className="homechild">Movies</Link>
                <Link to="series" className="homechild">Series</Link>
                <Link to="drama" className="homechild">Drama</Link>
            </div>
            <Outlet/>
        </>
    )
}

export default Home