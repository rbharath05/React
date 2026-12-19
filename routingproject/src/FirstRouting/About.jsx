
import { Link } from 'react-router-dom';

function About() {
    return (
        <>
            <div className="about-container">

                {/* Left Content */}
                <div className="about-content">

                    <p className="about-label">ABOUT US</p>

                    <h1 className="about-title">
                        Technology Made
                        <br />
                        Simple For Everyone.
                    </h1>

                    <p className="about-description">
                        Welcome to ElectroStore, your destination for
                        the latest electronics and technology products.
                        We offer a wide range of smartphones, laptops,
                        headphones and televisions in one place.
                    </p>

                    <p className="about-description">
                        Our goal is to make technology accessible
                        with quality products, great prices and
                        a simple shopping experience.
                    </p>

                    <Link to="/products" className="about-button">
                        Explore Products →
                    </Link>

                </div>

                {/* Right Image */}
                <div className="about-image-wrapper">

                    <img
                        src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1000"
                        alt="Modern technology"
                        className="about-image"
                    />

                </div>

            </div>

            {/* Highlights Section */}
            <div className="about-highlights">

                <div className="about-card">
                    <h2>Quality</h2>
                    <p>Discover quality electronics and accessories.</p>
                </div>

                <div className="about-card">
                    <h2>Variety</h2>
                    <p>Explore products across multiple categories.</p>
                </div>

                <div className="about-card">
                    <h2>Experience</h2>
                    <p>Enjoy a simple and convenient shopping experience.</p>
                </div>

            </div>
        </>
    );
}

export default About;

