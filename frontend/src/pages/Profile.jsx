import { useAuth } from '../context/AuthContext';

const Profile = () => {
    const { user, logout } = useAuth();

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h1 className="text-center">Your Profile</h1>
                <div style={{ marginTop: '2rem' }}>
                    <div className="input-group">
                        <label>Name</label>
                        <div style={{ fontSize: '1.2rem' }}>{user.name}</div>
                    </div>
                    <div className="input-group">
                        <label>Email</label>
                        <div style={{ fontSize: '1.2rem' }}>{user.email}</div>
                    </div>
                    <div className="input-group">
                        <label>Status</label>
                        <div style={{ fontSize: '1.2rem', color: user.isVerified ? 'var(--success)' : 'var(--error)' }}>
                            {user.isVerified ? 'Verified Account' : 'Unverified'}
                        </div>
                    </div>

                    <button onClick={logout} className="btn" style={{ marginTop: '2rem', background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)' }}>
                        Log Out
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
