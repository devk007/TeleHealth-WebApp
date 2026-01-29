import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { User, FileText, Calendar, Video, MessageSquare, CreditCard, Settings } from 'lucide-react';
import axios from 'axios';

const Sidebar = () => {
  const [userData, setUserData] = useState([])
  const navItems = [
    { path: '/patient-dashboard/medical-records', name: 'Medical Records', icon: FileText },
    { path: '/patient-dashboard/appointments', name: 'Appointments', icon: Calendar },
    { path: '/patient-dashboard/online-consultations', name: 'Online Consultations', icon: Video },
    { path: '/patient-dashboard/feedback', name: 'Feedback', icon: MessageSquare },
    { path: '/patient-dashboard/payments', name: 'Payments', icon: CreditCard },
    { path: '/patient-dashboard/profile-settings', name: 'Profile Settings', icon: Settings },
  ];

  useEffect(() => {
      const fetchUser = async () => {
        try {
          const response = await axios.get(`${import.meta.env.VITE_REACT_APP_BASE_URL}/auth/me`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          });
          console.log(response.data.data.user);
          setUserData(response.data.data.user);
  
          // log actual response data
        } catch (error) {
          console.error("Error fetching user:", error);
        }
      };
  
      fetchUser();
    }, []);

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 border-r border-slate-800">
      {/* Brand */}
      <div className="px-6 pt-6">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-white/10 flex items-center justify-center">
            <User size={18} className="text-slate-200" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-400">Patient</p>
            <h2 className="text-lg font-semibold">Dashboard</h2>
          </div>
        </div>
      </div>

      {/* Patient Profile */}
      <div className="px-6 pb-6 pt-5">
        <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
          <div className="flex items-center space-x-3">
            <div className="h-12 w-12 rounded-full overflow-hidden bg-slate-800 flex items-center justify-center">
              <img
                src="/profilephoto.jpg"
                alt="Patient"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-medium text-slate-100">
                {userData.firstName} {userData.lastName}
              </h2>
              <p className="text-xs text-slate-400">{userData.email}</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-white/5 px-3 py-2 text-slate-200">
              <p className="text-slate-400">Plan</p>
              <p className="font-semibold">Care+</p>
            </div>
            <div className="rounded-lg bg-white/5 px-3 py-2 text-slate-200">
              <p className="text-slate-400">Support</p>
              <p className="font-semibold">24/7</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 pb-6">
        <ul>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => 
                    `flex items-center px-4 py-3 text-sm rounded-xl transition-colors duration-150 ${
                      isActive 
                        ? 'bg-white/10 text-white border border-white/10' 
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <Icon size={18} className="mr-3" />
                  <span>{item.name}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar
