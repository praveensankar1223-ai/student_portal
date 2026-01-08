import { BrowserRouter, Routes, Route } from "react-router-dom";
import Frontpage from "./assets/componet/frontpage";
import Profile from "./assets/componet/profile";
import Login from "./log";
import Schedule from "./assets/componet/schedule";
import Materials from "./assets/componet/materials";
import Attendance from "./assets/componet/attendance";
import Assessment from "./assets/componet/assessment";
import Settings from "./assets/componet/settings";
import EditProfile from "./assets/componet/editProfile";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/frontpage" element={<Frontpage />} />
      <Route path="/schedule" element={<Schedule />}></Route>
      <Route path="/materials" element={<Materials />}></Route>
      <Route path="/attendance" element={<Attendance />}></Route>
      <Route path="/assessment" element={<Assessment/>}></Route>
      <Route path="/settings" element={<Settings />}></Route>
      <Route path="/profile" element={<Profile/>}></Route>
      <Route path="/editProfile" element={<EditProfile/>}></Route>
    </Routes>
  );
}
