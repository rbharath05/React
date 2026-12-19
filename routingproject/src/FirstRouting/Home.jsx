
import { Link } from 'react-router-dom';

function Home() {
    return (
        <>
            <div className="home-hero">

                <div className="hero-content">

                    <p className="hero-label">
                        WELCOME TO ELECTROSTORE
                    </p>

                    <h1 className="hero-title">
                        Upgrade Your <br />
                        Technology.
                    </h1>

                    <p className="hero-description">
                        Discover the latest electronics, smartphones,
                        laptops and accessories at amazing prices.
                        Find everything you need in one place.
                    </p>

                    <div className="hero-actions">
                        <Link to="/products" className="hero-button">
                            Shop Now →
                        </Link>
                    </div>

                    <p className="hero-offer">
                        Explore the latest technology and exciting deals!
                    </p>

                </div>

                <div className="hero-image-wrapper">

                    <img
                        src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000"
                        alt="Electronics collection"
                        className="hero-image"
                    />

                </div>

            </div>
        </>
    );
}

export default Home;
