import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./navbar";

export default function Profile() {
    const navigate = useNavigate();
    const [showSignOut, setShowSignOut] = useState(false);

    return (
        <>
            <div className="f-container">
                <div className="flex-container">
                    <Navbar />

                    <div className="side-content">
                        {/* Header */}
                        <header className="header-modern">
                            <div className="header-left">
                                <div className="greeting-section">
                                    <h2 className="greeting-title">
                                        <i className="bi bi-person-circle pe-2"></i>My Profile
                                    </h2>
                                    <p className="greeting-subtitle">Manage your personal information</p>
                                </div>
                            </div>
                            <div className="header-right">
                                <div className="dropdown position-relative">
                                    <button
                                        className="profile-btn-modern"
                                        type="button"
                                        onClick={() => setShowSignOut(!showSignOut)}
                                    >
                                        <div className="profile-avatar">
                                            <i className="bi bi-person-fill"></i>
                                        </div>
                                        <span className="profile-text">Mr.JHON</span>
                                        <i className="bi bi-chevron-down ms-2"></i>
                                    </button>

                                    {showSignOut && (
                                        <div className="logout-dropdown">
                                            <button
                                                className="logout-btn"
                                                onClick={() => navigate('/')}
                                            >
                                                <i className="bi bi-box-arrow-right pe-2"></i>
                                                Log out
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </header>

                        {/* Profile Content */}
                        <div className="profile-content">
                            <div className="profile-card-modern">
                                {/* Profile Header */}
                                <div className="profile-header-section">
                                    <div className="profile-avatar-large">
                                        <i className="bi bi-person-fill"></i>
                                    </div>
                                    <div className="profile-name-section">
                                        <h1 className="profile-name">Mr.Jhon</h1>
                                        <p className="profile-role">Teacher</p>
                                    </div>
                                </div>

                                {/* Profile Information */}
                                <div className="profile-info-section">
                                    <h3 className="section-title">
                                        <i className="bi bi-info-circle pe-2"></i>Contact Information
                                    </h3>
                                    
                                    <div className="info-grid">
                                        <div className="info-item">
                                            <div className="info-icon">
                                                <i className="bi bi-envelope-fill"></i>
                                            </div>
                                            <div className="info-content">
                                                <label className="info-label">Email Address</label>
                                                <p className="info-value">Jhonjkps@gamil.com</p>
                                            </div>
                                        </div>

                                        <div className="info-item">
                                            <div className="info-icon">
                                                <i className="bi bi-telephone-fill"></i>
                                            </div>
                                            <div className="info-content">
                                                <label className="info-label">Phone Number</label>
                                                <p className="info-value">91- 9003473232</p>
                                            </div>
                                        </div>

                                        <div className="info-item">
                                            <div className="info-icon">
                                                <i className="bi bi-geo-alt-fill"></i>
                                            </div>
                                            <div className="info-content">
                                                <label className="info-label">Location</label>
                                                <p className="info-value">Madurai, Tamilnadu, 625020</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Edit Button */}
                                <div className="profile-actions">
                                    <button 
                                        className="btn-edit-profile"
                                        onClick={() => navigate('/editProfile')}
                                    >
                                        <i className="bi bi-pencil-fill pe-2"></i>
                                        Edit Profile
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
