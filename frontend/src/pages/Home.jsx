import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="container" style={{ textAlign: 'center', paddingTop: '10vh' }}>
            <div style={{
                background: 'linear-gradient(to right, #6366f1, #a855f7, #ec4899)',
                filter: 'blur(80px)',
                opacity: 0.2,
                position: 'absolute',
                top: '20%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '60vw',
                height: '40vh',
                zIndex: -1
            }}></div>

            <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                Next Gen Authentication
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 3rem' }}>
                Experience the future of secure, seamless, and beautiful user authentication. Built with the MERN stack and designed for performance.
            </p>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/register" className="btn" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
                    Get Started
                </Link>
                <Link to="/login" className="btn" style={{ background: 'transparent', border: '1px solid var(--accent)' }}>
                    Log In
                </Link>
            </div>
        </div>
    );
};

export default Home;
