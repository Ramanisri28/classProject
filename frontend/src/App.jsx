import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from './pages/login';
import Projects from './pages/projects';
import Tasks from './pages/tasks';
import Teams from './pages/teams';
import Clients from './pages/clients';
import Dashboard from './pages/dashboard';
import Calender  from "./pages/calender";
import Settings from "./pages/settings";
import Register from "./pages/register";
import Admin from "./pages/Admin/adminlayout";
import ADashboard from "./pages/Admin/dashboard";
import AUserDetails from "./pages/Admin/userDetails";
import ASettings from "./pages/Admin/settings";
import Profile from "./pages/profile";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/tasks" element={<Tasks/>}/>
        <Route path="/teams" element={<Teams/>}/>
        <Route path="/clients" element={<Clients/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/calender" element={<Calender/>}/>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/admin" element={<Admin/>}>
          <Route path="dashboard" element={<ADashboard/>}/>
          <Route path="userdetails" element={<AUserDetails/>}/>
          <Route path="settings" element={<ASettings/>}/>

        </Route>
        <Route path="/profile" element={<Profile/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;