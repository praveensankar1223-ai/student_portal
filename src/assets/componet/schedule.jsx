import { useState } from "react";
import Navbar from "./navbar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Schedule() {
  const [schedules, setSchedules] = useState([
    {
      id: 1,
      day: "Monday",
      time: "09:00 AM - 10:00 AM",
      subject: "Mathematics",
      class: "Class 10-A",
      room: "Room 101",
    },
    {
      id: 2,
      day: "Monday",
      time: "10:30 AM - 11:30 AM",
      subject: "Physics",
      class: "Class 10-B",
      room: "Room 203",
    },
    {
      id: 3,
      day: "Tuesday",
      time: "09:00 AM - 10:00 AM",
      subject: "Chemistry",
      class: "Class 10-A",
      room: "Room 105",
    },
  ]);

  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Parent-Teacher Meeting",
      date: "2026-01-10",
      time: "02:00 PM",
      description: "Annual parent-teacher conference",
    },
    {
      id: 2,
      title: "Sports Day",
      date: "2026-01-15",
      time: "10:00 AM",
      description: "Annual sports competition",
    },
  ]);

  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);

  const [scheduleFormData, setScheduleFormData] = useState({
    day: "",
    time: "",
    subject: "",
    class: "",
    room: "",
  });

  const [eventFormData, setEventFormData] = useState({
    title: "",
    date: "",
    time: "",
    description: "",
  });

  // Schedule handlers
  const handleScheduleChange = (e) => {
    const { name, value } = e.target;
    setScheduleFormData((prev) => ({ ...prev, [name]: value }));
  };

  const openAddScheduleForm = () => {
    setEditingSchedule(null);
    setScheduleFormData({
      day: "",
      time: "",
      subject: "",
      class: "",
      room: "",
    });
    setShowScheduleForm(true);
  };

  const handleEditSchedule = (schedule) => {
    setEditingSchedule(schedule.id);
    setScheduleFormData({ ...schedule });
    setShowScheduleForm(true);
  };

  const handleDeleteSchedule = (id) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
    toast.success("Schedule deleted successfully", { position: "top-center" });
  };

  const handleSubmitSchedule = (e) => {
    e.preventDefault();

    if (editingSchedule) {
      setSchedules((prev) =>
        prev.map((s) =>
          s.id === editingSchedule ? { ...scheduleFormData, id: s.id } : s
        )
      );
      toast.success("Schedule updated successfully", { position: "top-center" });
    } else {
      const newSchedule = {
        ...scheduleFormData,
        id: Date.now(),
      };
      setSchedules((prev) => [...prev, newSchedule]);
      toast.success("Schedule added successfully", { position: "top-center" });
    }

    setShowScheduleForm(false);
    setEditingSchedule(null);
  };

  // Event handlers
  const handleEventChange = (e) => {
    const { name, value } = e.target;
    setEventFormData((prev) => ({ ...prev, [name]: value }));
  };

  const openAddEventForm = () => {
    setEditingEvent(null);
    setEventFormData({
      title: "",
      date: "",
      time: "",
      description: "",
    });
    setShowEventForm(true);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event.id);
    setEventFormData({ ...event });
    setShowEventForm(true);
  };

  const handleDeleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    toast.success("Event deleted successfully", { position: "top-center" });
  };

  const handleSubmitEvent = (e) => {
    e.preventDefault();

    if (editingEvent) {
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === editingEvent ? { ...eventFormData, id: ev.id } : ev
        )
      );
      toast.success("Event updated successfully", { position: "top-center" });
    } else {
      const newEvent = {
        ...eventFormData,
        id: Date.now(),
      };
      setEvents((prev) => [...prev, newEvent]);
      toast.success("Event added successfully", { position: "top-center" });
    }

    setShowEventForm(false);
    setEditingEvent(null);
  };

  const closeAllForms = () => {
    setShowScheduleForm(false);
    setShowEventForm(false);
    setEditingSchedule(null);
    setEditingEvent(null);
  };

  // Get upcoming events
  const getUpcomingEvents = () => {
    const today = new Date();
    return events
      .filter((event) => new Date(event.date) >= today)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  return (
    <>
      <div className="f-container">
        <ToastContainer />
        <div className="flex-container">
          <Navbar />

          <div className="side-content">
            <header className="mb-4">
              <h2 className="text-white">Teacher's Schedule</h2>
            </header>

            {/* Timetable Section */}
            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="text-white">Weekly Timetable</h3>
                <button className="btn btn-primary" onClick={openAddScheduleForm}>
                  <i className="bi bi-plus-circle pe-2"></i>Add Schedule
                </button>
              </div>

              <div className="schedule-container">
                {daysOfWeek.map((day) => (
                  <div key={day} className="day-schedule mb-4">
                    <h4 className="text-info mb-3">{day}</h4>
                    <div className="schedule-cards">
                      {schedules
                        .filter((s) => s.day === day)
                        .map((schedule) => (
                          <div key={schedule.id} className="schedule-card bg-dark text-white p-3 mb-2 rounded">
                            <div className="d-flex justify-content-between">
                              <div>
                                <h5 className="mb-1">{schedule.subject}</h5>
                                <p className="mb-1">
                                  <i className="bi bi-clock pe-2"></i>
                                  {schedule.time}
                                </p>
                                <p className="mb-1">
                                  <i className="bi bi-people pe-2"></i>
                                  {schedule.class}
                                </p>
                                <p className="mb-0">
                                  <i className="bi bi-door-open pe-2"></i>
                                  {schedule.room}
                                </p>
                              </div>
                              <div>
                                <button
                                  className="btn btn-sm btn-warning me-2"
                                  onClick={() => handleEditSchedule(schedule)}
                                >
                                  <i className="bi bi-pencil"></i>
                                </button>
                                <button
                                  className="btn btn-sm btn-danger"
                                  onClick={() => handleDeleteSchedule(schedule.id)}
                                >
                                  <i className="bi bi-trash"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      {schedules.filter((s) => s.day === day).length === 0 && (
                        <p className="text-muted">No classes scheduled</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Events Section */}
            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="text-white">Upcoming Events</h3>
                <button className="btn btn-success" onClick={openAddEventForm}>
                  <i className="bi bi-plus-circle pe-2"></i>Add Event
                </button>
              </div>

              <div className="events-container">
                {getUpcomingEvents().length > 0 ? (
                  getUpcomingEvents().map((event) => (
                    <div key={event.id} className="event-card bg-dark text-white p-3 mb-3 rounded">
                      <div className="d-flex justify-content-between">
                        <div>
                          <h5 className="mb-2">{event.title}</h5>
                          <p className="mb-1">
                            <i className="bi bi-calendar pe-2"></i>
                            {new Date(event.date).toLocaleDateString()}
                          </p>
                          <p className="mb-1">
                            <i className="bi bi-clock pe-2"></i>
                            {event.time}
                          </p>
                          <p className="mb-0 text-muted">{event.description}</p>
                        </div>
                        <div>
                          <button
                            className="btn btn-sm btn-warning me-2"
                            onClick={() => handleEditEvent(event)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDeleteEvent(event.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted">No upcoming events</p>
                )}
              </div>
            </div>

            {/* Schedule Form Popup */}
            {showScheduleForm && (
              <>
                <div className="popup-backdrop" onClick={closeAllForms}></div>
                <div className="student-focus">
                  <h2>{editingSchedule ? "Edit Schedule" : "Add Schedule"}</h2>
                  <form onSubmit={handleSubmitSchedule}>
                    <label>Day</label>
                    <select
                      name="day"
                      value={scheduleFormData.day}
                      onChange={handleScheduleChange}
                      required
                      className="form-control"
                    >
                      <option value="">Select Day</option>
                      {daysOfWeek.map((day) => (
                        <option key={day} value={day}>
                          {day}
                        </option>
                      ))}
                    </select>

                    <label>Time</label>
                    <input
                      type="text"
                      name="time"
                      value={scheduleFormData.time}
                      onChange={handleScheduleChange}
                      placeholder="e.g., 09:00 AM - 10:00 AM"
                      required
                    />

                    <label>Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={scheduleFormData.subject}
                      onChange={handleScheduleChange}
                      required
                    />

                    <label>Class</label>
                    <input
                      type="text"
                      name="class"
                      value={scheduleFormData.class}
                      onChange={handleScheduleChange}
                      placeholder="e.g., Class 10-A"
                      required
                    />

                    <label>Room</label>
                    <input
                      type="text"
                      name="room"
                      value={scheduleFormData.room}
                      onChange={handleScheduleChange}
                      placeholder="e.g., Room 101"
                      required
                    />

                    <button type="submit" className="btn btn-success w-100 mt-3">
                      {editingSchedule ? "Update Schedule" : "Add Schedule"}
                    </button>

                    <button
                      type="button"
                      className="close-btn mt-2"
                      onClick={closeAllForms}
                    >
                      Cancel
                    </button>
                  </form>
                </div>
              </>
            )}

            {/* Event Form Popup */}
            {showEventForm && (
              <>
                <div className="popup-backdrop" onClick={closeAllForms}></div>
                <div className="student-focus">
                  <h2>{editingEvent ? "Edit Event" : "Add Event"}</h2>
                  <form onSubmit={handleSubmitEvent}>
                    <label>Event Title</label>
                    <input
                      type="text"
                      name="title"
                      value={eventFormData.title}
                      onChange={handleEventChange}
                      required
                    />

                    <label>Date</label>
                    <input
                      type="date"
                      name="date"
                      value={eventFormData.date}
                      onChange={handleEventChange}
                      required
                      className="form-control"
                    />

                    <label>Time</label>
                    <input
                      type="time"
                      name="time"
                      value={eventFormData.time}
                      onChange={handleEventChange}
                      required
                      className="form-control"
                    />

                    <label>Description</label>
                    <textarea
                      name="description"
                      value={eventFormData.description}
                      onChange={handleEventChange}
                      rows="3"
                      className="form-control"
                    ></textarea>

                    <button type="submit" className="btn btn-success w-100 mt-3">
                      {editingEvent ? "Update Event" : "Add Event"}
                    </button>

                    <button
                      type="button"
                      className="close-btn mt-2"
                      onClick={closeAllForms}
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