import { useState } from "react";
import Navbar from "./navbar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Materials() {
  const [selectedClass, setSelectedClass] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [materials, setMaterials] = useState([
    {
      id: 1,
      title: "Mathematics - Chapter 1: Algebra",
      class: "Class 10",
      subject: "Mathematics",
      type: "PDF",
      size: "2.5 MB",
      uploadDate: "2026-01-02",
      description: "Introduction to algebraic expressions and equations",
    },
    {
      id: 2,
      title: "Physics - Newton's Laws",
      class: "Class 10",
      subject: "Physics",
      type: "PDF",
      size: "3.2 MB",
      uploadDate: "2026-01-03",
      description: "Complete notes on Newton's three laws of motion",
    },
    {
      id: 3,
      title: "Chemistry - Periodic Table",
      class: "Class 10",
      subject: "Chemistry",
      type: "PPT",
      size: "5.1 MB",
      uploadDate: "2026-01-04",
      description: "Interactive presentation on periodic table elements",
    },
    {
      id: 4,
      title: "English - Grammar Basics",
      class: "Class 9",
      subject: "English",
      type: "PDF",
      size: "1.8 MB",
      uploadDate: "2026-01-01",
      description: "Essential grammar rules and examples",
    },
    {
      id: 5,
      title: "Biology - Cell Structure",
      class: "Class 9",
      subject: "Biology",
      type: "PDF",
      size: "4.3 MB",
      uploadDate: "2026-01-03",
      description: "Detailed study of plant and animal cells",
    },
    {
      id: 6,
      title: "Mathematics - Geometry",
      class: "Class 9",
      subject: "Mathematics",
      type: "PDF",
      size: "3.7 MB",
      uploadDate: "2026-01-05",
      description: "Triangles, circles, and geometric properties",
    },
  ]);

  const [uploadFormData, setUploadFormData] = useState({
    title: "",
    class: "",
    subject: "",
    type: "",
    size: "",
    description: "",
    file: null,
  });

  const [selectedFileName, setSelectedFileName] = useState("");

  const classes = ["Class 9", "Class 10", "Class 11", "Class 12"];
  const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "History",
    "Geography",
  ];

  const handleUploadChange = (e) => {
    const { name, value } = e.target;
    setUploadFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFileName(file.name);
      setUploadFormData((prev) => ({
        ...prev,
        file: file,
        size: (file.size / (1024 * 1024)).toFixed(2) + " MB",
        type: file.name.split('.').pop().toUpperCase(),
      }));
    }
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    const newMaterial = {
      ...uploadFormData,
      id: Date.now(),
      uploadDate: new Date().toISOString().split("T")[0],
    };
    setMaterials((prev) => [newMaterial, ...prev]);
    toast.success("Material uploaded successfully", { position: "top-center" });
    setShowUploadForm(false);
    setSelectedFileName("");
    setUploadFormData({
      title: "",
      class: "",
      subject: "",
      type: "",
      size: "",
      description: "",
      file: null,
    });
  };

  const handleDeleteMaterial = (id) => {
    setMaterials((prev) => prev.filter((m) => m.id !== id));
    toast.success("Material deleted successfully", { position: "top-center" });
  };

  const filteredMaterials = materials.filter((material) => {
    const classMatch = selectedClass === "all" || material.class === selectedClass;
    const subjectMatch =
      selectedSubject === "all" || material.subject === selectedSubject;
    return classMatch && subjectMatch;
  });

  const getMaterialsByClass = (className) => {
    return materials.filter((m) => m.class === className);
  };

  const getFileIcon = (type) => {
    switch (type.toUpperCase()) {
      case "PDF":
        return "bi-file-pdf-fill text-danger";
      case "PPT":
        return "bi-file-ppt-fill text-warning";
      case "DOC":
        return "bi-file-word-fill text-primary";
      case "VIDEO":
        return "bi-camera-video-fill text-info";
      default:
        return "bi-file-earmark-fill text-secondary";
    }
  };

  return (
    <>
      <div className="f-container">
        <ToastContainer />
        <div className="flex-container">
          <Navbar />

          <div className="side-content">
            {/* Header */}
            <header className="mb-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h2 className="text-white mb-1">Study Materials</h2>
                  <p className="text-muted mb-0">
                    Manage and organize learning resources
                  </p>
                </div>
                <button
                  className="btn btn-primary"
                  onClick={() => setShowUploadForm(true)}
                >
                  <i className="bi bi-cloud-upload pe-2"></i>Upload Material
                </button>
              </div>
            </header>

            {/* Filters */}
            <div className="filters-section mb-4">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="text-white mb-2">Filter by Class</label>
                  <select
                    className="form-select"
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                  >
                    <option value="all">All Classes</option>
                    {classes.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="text-white mb-2">Filter by Subject</label>
                  <select
                    className="form-select"
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                  >
                    <option value="all">All Subjects</option>
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Class-wise Organization */}
            {selectedClass === "all" && selectedSubject === "all" ? (
              <div className="class-wise-materials">
                {classes.map((className) => {
                  const classMaterials = getMaterialsByClass(className);
                  if (classMaterials.length === 0) return null;

                  return (
                    <div key={className} className="class-section mb-5">
                      <h3 className="text-info mb-3">
                        <i className="bi bi-folder-fill pe-2"></i>
                        {className} Materials ({classMaterials.length})
                      </h3>

                      {/* Group by Subject */}
                      <div className="subjects-grid">
                        {subjects.map((subject) => {
                          const subjectMaterials = classMaterials.filter(
                            (m) => m.subject === subject
                          );
                          if (subjectMaterials.length === 0) return null;

                          return (
                            <div key={subject} className="subject-group mb-4">
                              <h5 className="text-white mb-3">
                                <i className="bi bi-book pe-2"></i>
                                {subject}
                              </h5>
                              <div className="materials-list">
                                {subjectMaterials.map((material) => (
                                  <div
                                    key={material.id}
                                    className="material-card bg-dark text-white p-3 mb-3 rounded"
                                  >
                                    <div className="d-flex align-items-start">
                                      <i
                                        className={`${getFileIcon(
                                          material.type
                                        )} fs-2 me-3`}
                                      ></i>
                                      <div className="flex-grow-1">
                                        <h6 className="mb-1">{material.title}</h6>
                                        <p className="text-muted small mb-2">
                                          {material.description}
                                        </p>
                                        <div className="d-flex gap-3 text-muted small">
                                          <span>
                                            <i className="bi bi-file-earmark pe-1"></i>
                                            {material.type}
                                          </span>
                                          <span>
                                            <i className="bi bi-hdd pe-1"></i>
                                            {material.size}
                                          </span>
                                          <span>
                                            <i className="bi bi-calendar pe-1"></i>
                                            {new Date(
                                              material.uploadDate
                                            ).toLocaleDateString()}
                                          </span>
                                        </div>
                                      </div>
                                      <div>
                                        <button className="btn btn-sm btn-success me-2">
                                          <i className="bi bi-download"></i>
                                        </button>
                                        <button
                                          className="btn btn-sm btn-danger"
                                          onClick={() =>
                                            handleDeleteMaterial(material.id)
                                          }
                                        >
                                          <i className="bi bi-trash"></i>
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Filtered Materials */
              <div className="filtered-materials">
                <h3 className="text-info mb-3">
                  {selectedClass !== "all" && `${selectedClass} - `}
                  {selectedSubject !== "all" && selectedSubject}
                  {selectedClass === "all" && selectedSubject === "all" && "All "}
                  Materials ({filteredMaterials.length})
                </h3>
                <div className="materials-list">
                  {filteredMaterials.map((material) => (
                    <div
                      key={material.id}
                      className="material-card bg-dark text-white p-3 mb-3 rounded"
                    >
                      <div className="d-flex align-items-start">
                        <i
                          className={`${getFileIcon(material.type)} fs-2 me-3`}
                        ></i>
                        <div className="flex-grow-1">
                          <h6 className="mb-1">{material.title}</h6>
                          <p className="text-muted small mb-2">
                            {material.description}
                          </p>
                          <div className="d-flex gap-3 text-muted small">
                            <span>
                              <i className="bi bi-mortarboard pe-1"></i>
                              {material.class}
                            </span>
                            <span>
                              <i className="bi bi-book pe-1"></i>
                              {material.subject}
                            </span>
                            <span>
                              <i className="bi bi-file-earmark pe-1"></i>
                              {material.type}
                            </span>
                            <span>
                              <i className="bi bi-hdd pe-1"></i>
                              {material.size}
                            </span>
                            <span>
                              <i className="bi bi-calendar pe-1"></i>
                              {new Date(material.uploadDate).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div>
                          <button className="btn btn-sm btn-success me-2">
                            <i className="bi bi-download"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDeleteMaterial(material.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filteredMaterials.length === 0 && (
                    <p className="text-muted text-center py-5">
                      No materials found for the selected filters
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Upload Form Popup */}
            {showUploadForm && (
              <>
                <div
                  className="popup-backdrop"
                  onClick={() => setShowUploadForm(false)}
                ></div>
                <div className="student-focus">
                  <h2>Upload New Material</h2>
                  <form onSubmit={handleUploadSubmit}>
                    <label>Select File</label>
                    <div className="file-input-wrapper mb-3">
                      <input
                        type="file"
                        id="file-upload"
                        onChange={handleFileChange}
                        className="form-control"
                        accept=".pdf,.ppt,.pptx,.doc,.docx,.mp4,.avi"
                        required
                      />
                      {selectedFileName && (
                        <div className="text-success mt-2">
                          <i className="bi bi-check-circle pe-2"></i>
                          {selectedFileName}
                        </div>
                      )}
                    </div>

                    <label>Title</label>
                    <input
                      type="text"
                      name="title"
                      value={uploadFormData.title}
                      onChange={handleUploadChange}
                      required
                    />

                    <label>Class</label>
                    <select
                      name="class"
                      value={uploadFormData.class}
                      onChange={handleUploadChange}
                      required
                      className="form-control"
                    >
                      <option value="">Select Class</option>
                      {classes.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>

                    <label>Subject</label>
                    <select
                      name="subject"
                      value={uploadFormData.subject}
                      onChange={handleUploadChange}
                      required
                      className="form-control"
                    >
                      <option value="">Select Subject</option>
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>

                    <label>File Type</label>
                    <input
                      type="text"
                      name="type"
                      value={uploadFormData.type}
                      className="form-control"
                      readOnly
                      placeholder="Auto-detected from file"
                    />

                    <label>File Size</label>
                    <input
                      type="text"
                      name="size"
                      value={uploadFormData.size}
                      className="form-control"
                      readOnly
                      placeholder="Auto-calculated"
                    />

                    <label>Description</label>
                    <textarea
                      name="description"
                      value={uploadFormData.description}
                      onChange={handleUploadChange}
                      rows="3"
                      className="form-control"
                    ></textarea>

                    <button type="submit" className="btn btn-success w-100 mt-3">
                      Upload Material
                    </button>

                    <button
                      type="button"
                      className="close-btn mt-2"
                      onClick={() => setShowUploadForm(false)}
                    >
                      Cancel
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}