import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./navbar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EditProfile() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "Mr.Jhon",
        email: "Jhonjkps@gmail.com",
        phone: "91-9003473232",
        address: "Madurai,Tamilnadu,625020"
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success('Profile updated successfully!', {
            position: "top-center"
        });
        setTimeout(() => navigate('/profile'), 1500);
    };

    return (
        <>
            <div className="f-container">
                <ToastContainer />
                <div className="flex-container">
                    <Navbar />

                    <div className="side-content">
                        {/* Header */}
                        <header className="header-modern">
                            <div className="header-left">
                                <div className="greeting-section">
                                    <h2 className="greeting-title">
                                        <i className="bi bi-pencil-square pe-2"></i>Edit Profile
                                    </h2>
                                    <p className="greeting-subtitle">Update your personal information</p>
                                </div>
                            </div>
                            <div className="header-right">
                                <button
                                    className="back-to-profile-btn"
                                    onClick={() => navigate('/profile')}
                                >
                                    <i className="bi bi-arrow-left pe-2"></i>
                                    Back to Profile
                                </button>
                            </div>
                        </header>

                        {/* Edit Profile Form */}
                        <div className="edit-profile-content">
                            <div className="edit-profile-card-modern">
                                <form onSubmit={handleSubmit} className="modern-form">
                                    <div className="form-group-modern">
                                        <label className="form-label-modern">
                                            <i className="bi bi-person pe-2"></i>Full Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-input-modern"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter your name"
                                            required
                                        />
                                    </div>

                                    <div className="form-group-modern">
                                        <label className="form-label-modern">
                                            <i className="bi bi-envelope pe-2"></i>Email Address
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-input-modern"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            required
                                        />
                                    </div>

                                    <div className="form-group-modern">
                                        <label className="form-label-modern">
                                            <i className="bi bi-telephone pe-2"></i>Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            className="form-input-modern"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Enter your phone number"
                                            required
                                        />
                                    </div>

                                    <div className="form-group-modern">
                                        <label className="form-label-modern">
                                            <i className="bi bi-geo-alt pe-2"></i>Address
                                        </label>
                                        <textarea
                                            name="address"
                                            className="form-input-modern form-textarea-modern"
                                            value={formData.address}
                                            onChange={handleChange}
                                            placeholder="Enter your address"
                                            rows="3"
                                            required
                                        />
                                    </div>

                                    <div className="form-actions-modern">
                                        <button type="submit" className="btn-save-modern">
                                            <i className="bi bi-check-circle pe-2"></i>
                                            Save Changes
                                        </button>
                                        <button 
                                            type="button" 
                                            className="btn-cancel-modern"
                                            onClick={() => navigate('/profile')}
                                        >
                                            <i className="bi bi-x-circle pe-2"></i>
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}