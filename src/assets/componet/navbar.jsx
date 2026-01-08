import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <nav>
            <div className="logo">
                <h2><NavLink to="/">🎓 ClassHub</NavLink></h2>
            </div>

            <ul className="nav-link">
                <li>
                    <NavLink 
                        to="/frontpage"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                       <i className="bi bi-speedometer2"></i>Dashboard
                    </NavLink>
                </li>

                <li>
                    <NavLink 
                        to="/schedule"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        <i className="bi bi-calendar-check"></i>Schedule
                    </NavLink>
                </li>

                <li>
                    <NavLink 
                        to="/materials"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        <i className="bi bi-folder-fill"></i>Materials
                    </NavLink>
                </li>

                <li>
                    <NavLink 
                        to="/attendance"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        <i className="bi bi-clipboard-check"></i>Attendance
                    </NavLink>
                </li>

                <li>
                    <NavLink 
                        to="/assessment"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        <i className="bi bi-clipboard-data"></i>Assessment
                    </NavLink>
                </li>

                <li>
                    <NavLink 
                        to="/settings"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        <i className="bi bi-gear-fill"></i>Settings
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}
