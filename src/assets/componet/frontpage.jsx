import React, { useEffect, useState } from "react";
import Navbar from "./navbar";
import StudentList from "./StudentList";
import { useNavigate } from "react-router-dom";
import Mapbox from "./mapBox";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Frontpage() {
  const navigate = useNavigate();
  const [data,setData]=useState([])
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editRollno, setEditRollno] = useState(null);
  
  // 🔁 NEW: control map visibility in the form
  const [showMapPicker, setShowMapPicker] = useState(false);

  const [students, setStudents] = useState([
    {
      name: "Angela Yu",
      rollno: "2025001",
      course: "B.Sc Computer Science",
      marks: { tamil: 88, english: 92, maths: 95, science: 90, social: 89 },
      total: 454,
      average: 90.8,
      location: "Madurai, Tamil Nadu 625020",
      markerX: 78.17101,
      markerY: 9.94803,
    },
    {
      name: "John Doe",
      rollno: "2025002",
      course: "BCA",
      marks: { tamil: 80, english: 85, maths: 89, science: 82, social: 84 },
      total: 420,
      average: 84,
      location: "Chennai, Tamil Nadu 600001",
      markerX: 80.27068,
      markerY: 13.08268,
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    rollno: "",
    course: "",
    location: "",
    markerX: 78.0,
    markerY: 10.0,
    marks: { tamil: "", english: "", maths: "", science: "", social: "" },
    total: 0,
    average: 0,
  });

  const fetchData = async()=>{
     const res =  await axios.get('https://658e7e2e2871a9866e7942e0.mockapi.io/api/v1/seoproducts')
    console.log(res.data)
    setData(res.data)
  }

  useEffect (()=>{
   fetchData();
  },[])

  

  // Generic input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Marks input logic
  const handleMarksChange = (e) => {
    const { name, value } = e.target;
    const val = value === "" ? "" : Number(value);
    if (val !== "" && (val < 0 || val > 100)) return;

    const updatedMarks = { ...formData.marks, [name]: val };
    const total = Object.values(updatedMarks).reduce(
      (sum, m) => sum + (Number(m) || 0),
      0
    );

    const count = Object.values(updatedMarks).filter((x) => x !== "").length;
    const avg = count > 0 ? total / count : 0;

    setFormData((prev) => ({
      ...prev,
      marks: updatedMarks,
      total,
      average: avg,
    }));
  };

  // Add New
  const openAddForm = () => {
    setEditRollno(null);
    setFormData({
      name: "",
      rollno: "",
      course: "",
      location: "",
      markerX: 78.0,
      markerY: 10.0,
      marks: { tamil: "", english: "", maths: "", science: "", social: "" },
      total: 0,
      average: 0,
    });
    setShowForm(true);
    setShowMapPicker(false); // hide map when opening new form
  };

  // Edit
  const handleEditStudent = (student) => {
    setEditRollno(student.rollno);
    setFormData({
      ...student,
      marks: { ...student.marks },
      location: student.location || "",
    });
    setShowForm(true);
    setShowMapPicker(false); // start with map hidden
  };

  // Delete
  const handleDeleteStudent = (rollno) => {
    setStudents((prev) => prev.filter((s) => s.rollno !== rollno));
    if (selectedStudent?.rollno === rollno) setSelectedStudent(null);
  };

  // Save Form
  const handleSubmitStudent = async(e) => {
    e.preventDefault();

    const newStudent = { ...formData };

    if (editRollno) {
      setStudents((prev) =>
        prev.map((s) => (s.rollno === editRollno ? newStudent : s))
      );
      toast.success('Student data updated successfully', {
        position: "top-center"
      });
    } else {
      setStudents((prev) => [...prev, newStudent]);
      toast.success('Student data added successfully', {
        position: "top-center"
      });
      try {
        const res = await axios.post('https://658e7e2e2871a9866e7942e0.mockapi.io/api/v1/seoproducts', newStudent);
        console.log(res);
      } catch (error) {
        console.error("Error saving student:", error);
      }
    }
   
    setShowForm(false);
    setEditRollno(null);
    setShowMapPicker(false);
  };

  const closeAllPopups = () => {
    setSelectedStudent(null);
    setShowForm(false);
    setEditRollno(null);
    setShowMapPicker(false);
  };

  // Analytics calculations
  const totalStudents = students.length;
  const averageScore = students.length > 0 
    ? (students.reduce((sum, s) => sum + s.average, 0) / students.length).toFixed(1)
    : 0;
  const highPerformers = students.filter(s => s.average >= 85).length;
  const lowPerformers = students.filter(s => s.average < 60).length;
  
  // Recent activities
  const recentActivities = [
    { id: 1, type: "assessment", message: "New assessment added for Class 10", time: "2 hours ago", icon: "bi-clipboard-check" },
    { id: 2, type: "material", message: "Physics notes uploaded", time: "5 hours ago", icon: "bi-file-earmark-pdf" },
    { id: 3, type: "attendance", message: "Attendance marked for today", time: "1 day ago", icon: "bi-calendar-check" },
    { id: 4, type: "student", message: "New student enrolled", time: "2 days ago", icon: "bi-person-plus" },
  ];

  // Performance distribution
  const getPerformanceStats = () => {
    const excellent = students.filter(s => s.average >= 90).length;
    const good = students.filter(s => s.average >= 75 && s.average < 90).length;
    const average = students.filter(s => s.average >= 60 && s.average < 75).length;
    const needsImprovement = students.filter(s => s.average < 60).length;
    return { excellent, good, average, needsImprovement };
  };

  const performanceStats = getPerformanceStats();

  const isBlur = selectedStudent || showForm;

  return (
    <div className="f-container">
      <ToastContainer />
      <div className="flex-container">
        <Navbar />

        <div className="side-content">
          {/* Header */}
          <header className="header-modern">
            <div className="header-left">
              <div className="greeting-section">
                <h1 className="greeting-title">Welcome Back! 👋</h1>
                <p className="greeting-subtitle">Here's what's happening with your students today</p>
              </div>
            </div>
            <div className="header-right">
              <div className="search-wrapper">
                <i className="bi bi-search search-icon"></i>
                <input 
                  type="search" 
                  placeholder="Search students, classes..." 
                  className="search-input-modern" 
                />
              </div>
              <button
                className="profile-btn-modern"
                type="button"
                onClick={() => navigate("/profile")}
              >
                <div className="profile-avatar">
                  <i className="bi bi-person-fill"></i>
                </div>
                <span className="profile-text">Profile</span>
              </button>
            </div>
          </header>

          {/* Dashboard Analytics Section */}
          <div className="dashboard-analytics mb-5">
            <div className="dashboard-header mb-4">
              <div>
                <h2 className="text-white mb-1 fw-bold">
                  <i className="bi bi-grid-fill pe-2"></i>Dashboard Overview
                </h2>
                <p className="text-muted mb-0">Welcome back! Here's what's happening with your students today.</p>
              </div>
            </div>
            
            {/* Stats Cards */}
            <div className="row g-4 mb-5">
              <div className="col-lg-3 col-md-6">
                <div className="stat-card-modern bg-card-primary">
                  <div className="stat-icon-wrapper">
                    <i className="bi bi-people-fill"></i>
                  </div>
                  <div className="stat-content">
                    <p className="stat-label">Total Students</p>
                    <h3 className="stat-value">{totalStudents}</h3>
                    <span className="stat-badge badge-primary">
                      <i className="bi bi-arrow-up"></i> Active
                    </span>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="stat-card-modern bg-card-success">
                  <div className="stat-icon-wrapper">
                    <i className="bi bi-graph-up-arrow"></i>
                  </div>
                  <div className="stat-content">
                    <p className="stat-label">Average Score</p>
                    <h3 className="stat-value">{averageScore}%</h3>
                    <span className="stat-badge badge-success">
                      <i className="bi bi-check-circle"></i> Good
                    </span>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="stat-card-modern bg-card-info">
                  <div className="stat-icon-wrapper">
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <div className="stat-content">
                    <p className="stat-label">High Performers</p>
                    <h3 className="stat-value">{highPerformers}</h3>
                    <span className="stat-badge badge-info">
                      <i className="bi bi-trophy"></i> Excellent
                    </span>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="stat-card-modern bg-card-warning">
                  <div className="stat-icon-wrapper">
                    <i className="bi bi-exclamation-circle-fill"></i>
                  </div>
                  <div className="stat-content">
                    <p className="stat-label">Need Attention</p>
                    <h3 className="stat-value">{lowPerformers}</h3>
                    <span className="stat-badge badge-warning">
                      <i className="bi bi-flag"></i> Follow Up
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Distribution */}
            <div className="row g-4 mb-5">
              <div className="col-lg-8">
                <div className="analytics-card-modern">
                  <div className="card-header-modern">
                    <h4 className="text-white mb-1">
                      <i className="bi bi-bar-chart-line-fill pe-2"></i>Performance Distribution
                    </h4>
                    <p className="text-muted small mb-0">Student performance breakdown by grade ranges</p>
                  </div>
                  <div className="performance-bars-modern">
                    <div className="performance-item-modern">
                      <div className="performance-header">
                        <div className="d-flex align-items-center gap-2">
                          <span className="performance-dot bg-success"></span>
                          <span className="performance-label">Excellent</span>
                          <span className="performance-range">(90-100)</span>
                        </div>
                        <div className="performance-count">
                          <span className="count-number">{performanceStats.excellent}</span>
                          <span className="count-label">students</span>
                        </div>
                      </div>
                      <div className="progress-modern">
                        <div 
                          className="progress-bar-modern bg-success" 
                          style={{width: `${totalStudents > 0 ? (performanceStats.excellent / totalStudents) * 100 : 0}%`}}
                        >
                          <span className="progress-percent">{totalStudents > 0 ? ((performanceStats.excellent / totalStudents) * 100).toFixed(0) : 0}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="performance-item-modern">
                      <div className="performance-header">
                        <div className="d-flex align-items-center gap-2">
                          <span className="performance-dot bg-info"></span>
                          <span className="performance-label">Good</span>
                          <span className="performance-range">(75-89)</span>
                        </div>
                        <div className="performance-count">
                          <span className="count-number">{performanceStats.good}</span>
                          <span className="count-label">students</span>
                        </div>
                      </div>
                      <div className="progress-modern">
                        <div 
                          className="progress-bar-modern bg-info" 
                          style={{width: `${totalStudents > 0 ? (performanceStats.good / totalStudents) * 100 : 0}%`}}
                        >
                          <span className="progress-percent">{totalStudents > 0 ? ((performanceStats.good / totalStudents) * 100).toFixed(0) : 0}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="performance-item-modern">
                      <div className="performance-header">
                        <div className="d-flex align-items-center gap-2">
                          <span className="performance-dot bg-warning"></span>
                          <span className="performance-label">Average</span>
                          <span className="performance-range">(60-74)</span>
                        </div>
                        <div className="performance-count">
                          <span className="count-number">{performanceStats.average}</span>
                          <span className="count-label">students</span>
                        </div>
                      </div>
                      <div className="progress-modern">
                        <div 
                          className="progress-bar-modern bg-warning" 
                          style={{width: `${totalStudents > 0 ? (performanceStats.average / totalStudents) * 100 : 0}%`}}
                        >
                          <span className="progress-percent">{totalStudents > 0 ? ((performanceStats.average / totalStudents) * 100).toFixed(0) : 0}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="performance-item-modern">
                      <div className="performance-header">
                        <div className="d-flex align-items-center gap-2">
                          <span className="performance-dot bg-danger"></span>
                          <span className="performance-label">Needs Improvement</span>
                          <span className="performance-range">(&lt;60)</span>
                        </div>
                        <div className="performance-count">
                          <span className="count-number">{performanceStats.needsImprovement}</span>
                          <span className="count-label">students</span>
                        </div>
                      </div>
                      <div className="progress-modern">
                        <div 
                          className="progress-bar-modern bg-danger" 
                          style={{width: `${totalStudents > 0 ? (performanceStats.needsImprovement / totalStudents) * 100 : 0}%`}}
                        >
                          <span className="progress-percent">{totalStudents > 0 ? ((performanceStats.needsImprovement / totalStudents) * 100).toFixed(0) : 0}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="analytics-card-modern">
                  <div className="card-header-modern">
                    <h4 className="text-white mb-1">
                      <i className="bi bi-bell-fill pe-2"></i>Recent Activities
                    </h4>
                    <p className="text-muted small mb-0">Latest updates and notifications</p>
                  </div>
                  <div className="activities-list-modern">
                    {recentActivities.map((activity, index) => (
                      <div key={activity.id} className="activity-item-modern">
                        <div className="activity-icon-wrapper">
                          <i className={`${activity.icon}`}></i>
                        </div>
                        <div className="activity-content">
                          <p className="activity-message">{activity.message}</p>
                          <span className="activity-time">
                            <i className="bi bi-clock pe-1"></i>
                            {activity.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="card-footer-modern">
                    <a href="#" className="view-all-link">
                      View all activities
                      <i className="bi bi-arrow-right ps-2"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Add Student Button */}
          <div className="d-grid gap-2 d-md-flex justify-content-md-end pt-3">
            <button className="btn btn-primary" onClick={openAddForm}>
              <i className="bi bi-plus-circle pe-2"></i>Add Student
            </button>
          </div>

          {/* Student Cards */}
          <div className="students-wrapper">
            <div className={isBlur ? "students-cards blur-bg" : "students-cards"}>
              <div className="cards">
                <StudentList
                  data={data}
                  students={students}
                  onStudentClick={setSelectedStudent}
                  onEdit={handleEditStudent}
                  onDelete={handleDeleteStudent}
                />
              </div>
            </div>

            {/* VIEW POPUP */}
            {selectedStudent && (
              <>
                <div className="popup-backdrop" onClick={closeAllPopups}></div>
                <div className="student-focus">
                  <h2>{selectedStudent.name}</h2>
                  <p><strong>Roll No:</strong> {selectedStudent.rollno}</p>
                  <p><strong>Course:</strong> {selectedStudent.course}</p>

                  <p className="mt-2">
                    <strong>Location:</strong>{" "}
                    {selectedStudent.location || "Not Set"}
                  </p>

                  {/* always show map in view mode */}
                  <div className="map-container">
                    <Mapbox
                      formData={selectedStudent}
                      readOnly={true}
                      setFormData={null}
                    />
                  </div>

                  <h3 className="mt-3">Marks</h3>
                  <table className="marks-table">
                    <tbody>
                      {Object.entries(selectedStudent.marks).map(([sub, mark]) => (
                        <tr key={sub}>
                          <td>{sub.toUpperCase()}</td>
                          <td>{mark}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <h4>Total: {selectedStudent.total}</h4>
                  <h4>Average: {selectedStudent.average.toFixed(2)}</h4>

                  <button className="close-btn mt-3" onClick={closeAllPopups}>
                    Close
                  </button>
                </div>
              </>
            )}

            {/* ADD / EDIT FORM POPUP */}
            {showForm && (
              <>
                <div className="popup-backdrop" onClick={closeAllPopups}></div>

                <div className="student-focus">
                  <h2>{editRollno ? "Edit Student" : "Add New Student"}</h2>

                  <form onSubmit={handleSubmitStudent}>
                    <label>Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                    <label>Roll No</label>
                    <input
                      type="text"
                      name="rollno"
                      value={formData.rollno}
                      onChange={handleChange}
                      required
                    />

                    <label>Course</label>
                    <input
                      type="text"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      required
                    />

                    {/* Location + icon */}
                    <label>Location</label>
                    <div className="d-flex align-items-center">
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Select on map"
                        className="form-control"
                      />
                      <i
                        className="bi bi-geo-alt-fill fs-4 ms-2 text-primary"
                        style={{ cursor: "pointer" }}
                        onClick={() => setShowMapPicker((prev) => !prev)}
                        title="Pick from map"
                      ></i>
                    </div>

                    {/* MAPBOX - only visible when icon clicked */}
                    {showMapPicker && (
                      <>
                        <small className="text-light d-block mt-1">
                          Click on the map to pick exact address
                        </small>
                        <div className="map-container mt-2">
                          <Mapbox
                            formData={formData}
                            setFormData={setFormData}
                            readOnly={false}
                          />
                        </div>
                      </>
                    )}

                    {/* MARKS */}
                    <h4 className="mt-3">Marks</h4>

                    {["tamil", "english", "maths", "science", "social"].map((sub) => (
                      <div key={sub}>
                        <label>{sub.toUpperCase()}</label>
                        <input
                          type="number"
                          name={sub}
                          value={formData.marks[sub]}
                          onChange={handleMarksChange}
                          max="100"
                        />
                      </div>
                    ))}

                    <button type="submit" className="btn btn-success w-100 mt-3">
                      {editRollno ? "Save Changes" : "Add Student"}
                    </button>

                    <button type="button" className="close-btn mt-2" onClick={closeAllPopups}>
                      Cancel
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
