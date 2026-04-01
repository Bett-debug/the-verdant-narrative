import React from 'react';
import { NavLink } from 'react-router-dom';
import { Image, Terminal, BookOpen, Mail } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Sidebar() {
  const navItems = [
    { name: 'Gallery', icon: Image, path: '/' },
    { name: 'Code', icon: Terminal, path: '/case-study' },
    { name: 'Journal', icon: BookOpen, path: '/archives' },
    { name: 'Contact', icon: Mail, path: '/contact' },
  ];

  return (
    <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-stone-100 flex-col p-6 space-y-8 z-40">
      <div className="flex flex-col gap-1">
        <div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center mb-2 overflow-hidden">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwKajhkEMEkc1teHfrug7TJra6RQWN0VdZ8hJzLiVqmMSo2ZAytf6J3FfJVCerIYEH3jw53LfD1GB9aeHE-RVLu0lqX9uigH8jP72mj-1r1h0lS8BR7ISXSLASmJGaM1HJeBkxl9T_o9vj11XUVE6WHEBSsHmX0Z5kyOqcgha4DpxM2FTwaU1EgkNs0Xgt5MeHMEfrqovP69fZFbesXu5FYI8Tl3xgR4cKkIVzxlXLN6x1G75If6H8HU1WJuTUpyCAaD8kKjXcW9Y" 
            alt="Arboretum Logo" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <h2 className="text-xl font-black text-primary">Portfolio</h2>
        <p className="text-xs opacity-60 text-primary">V1.0 Arboretum</p>
      </div>

      <nav className="flex-grow space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 rounded-lg p-3 transition-colors ease-in-out duration-200 font-medium",
              isActive 
                ? "bg-primary/10 text-primary" 
                : "text-stone-600 hover:bg-primary/5"
            )}
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <button className="mt-auto bg-primary text-on-primary py-3 px-6 rounded-full font-bold hover:opacity-90 transition-opacity">
        Inquire
      </button>
    </aside>
  );
}
