import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const TopAppBar = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [dateTime, setDateTime] = useState({
    date: '',
    time: ''
  });

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const options = { weekday: 'long', day: 'numeric', month: 'long' };
      const dateStr = now.toLocaleDateString('es-ES', options);
      
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
      const timeStr = `${hours}:${minutes} ${ampm}`;

      setDateTime({ date: dateStr, time: timeStr });
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <header className="flex justify-between items-center w-full px-8 h-16 sticky top-0 z-40 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md hidden md:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-muted text-lg">
            search
          </span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/20"
            placeholder="Buscar canales, reportes o zonas..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
          <span className="material-symbols-outlined text-amber-500 text-lg">cloud</span>
          <span className="text-xs font-semibold text-night">Lluvia prevista 18:00</span>
        </div>

        <div className="text-right hidden sm:block">
          <p className="text-xs font-bold text-night capitalize">{dateTime.date}</p>
          <p className="text-[10px] text-muted uppercase tracking-wider">{dateTime.time}</p>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 text-muted hover:bg-slate-50 rounded-full relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-risk-high rounded-full border-2 border-white"></span>
          </button>
          
          <button 
            onClick={handleLogout}
            title="Cerrar sesión"
            className="p-2 text-muted hover:bg-slate-50 rounded-full text-risk-high hover:text-risk-critical transition-colors"
          >
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};
