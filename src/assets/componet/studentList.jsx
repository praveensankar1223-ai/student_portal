import React from "react";

export default function StudentList({ students, onStudentClick, onEdit, onDelete ,data}) {
  console.log(data)
  return (
    <div className="student-grid">
      {data.map((st, i) => {
        const marks = st.marks || {};

        return (
          <div
            className="student-card readable-card"
            key={i}
            onClick={() => onStudentClick(st)}
          >
            <div className="student-header">
              <div>
                <h3 className="student-name">{st.name}</h3>
                <p className="student-meta">Roll No: <span>{st.rollno}</span></p>
                <p className="student-meta">Course: <span>{st.course}</span></p>
              </div>

              <div className="student-summary">
                <span className="badge bg-success mb-1">
                  Total: {st.total ?? 0}
                </span>
                <br />
                <span className="badge bg-info">
                  Avg: {st.average ? st.average.toFixed(2) : "0.00"}
                </span>
              </div>
            </div>

            <hr className="student-divider" />

            {marks && Object.keys(marks).length > 0 ? (
              <>
                <p className="marks-title">Marks</p>
                <table className="marks-table-readable">
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th className="text-end">Marks</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Tamil</td>
                      <td className="text-end">{marks.tamil ?? "-"}</td>
                    </tr>
                    <tr>
                      <td>English</td>
                      <td className="text-end">{marks.english ?? "-"}</td>
                    </tr>
                    <tr>
                      <td>Maths</td>
                      <td className="text-end">{marks.maths ?? "-"}</td>
                    </tr>
                    <tr>
                      <td>Science</td>
                      <td className="text-end">{marks.science ?? "-"}</td>
                    </tr>
                    <tr>
                      <td>Social</td>
                      <td className="text-end">{marks.social ?? "-"}</td>
                    </tr>
                  </tbody>
                </table>
              </>
            ) : (
              <p className="no-marks">No marks added yet.</p>
            )}

            {/* Actions row */}
            <div className="d-flex justify-content-between mt-3">
              <button
                className="btn btn-sm btn-outline-warning"
                onClick={(e) => {
                  e.stopPropagation(); // prevent opening details popup
                  onEdit(st);
                }}
              >
                Edit
              </button>

              <button
                className="btn btn-sm btn-outline-danger"
                onClick={(e) => {
                  e.stopPropagation(); // prevent opening details popup
                  onDelete(st.rollno);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

