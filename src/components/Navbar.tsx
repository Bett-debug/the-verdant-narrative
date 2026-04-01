import React from 'react';
import { NavLink } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-stone-50/80 backdrop-blur-xl md:pl-64">
      <div className="flex justify-between items-center px-8 py-4 max-w-full mx-auto">
        <NavLink to="/" className="text-2xl font-bold italic text-primary">
          The Verdant Narrative
        </NavLink>
        
        <nav className="hidden md:flex items-center space-x-8">
          <NavLink 
            to="/" 
            className={({ isActive }) => cn(
              "pb-1 tracking-tight text-lg transition-all duration-300",
              isActive ? "text-primary border-b-2 border-primary" : "text-stone-500 hover:text-primary"
            )}
          >
            Work
          </NavLink>
          <NavLink 
            to="/archives" 
            className={({ isActive }) => cn(
              "pb-1 tracking-tight text-lg transition-all duration-300",
              isActive ? "text-primary border-b-2 border-primary" : "text-stone-500 hover:text-primary"
            )}
          >
            Archives
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => cn(
              "pb-1 tracking-tight text-lg transition-all duration-300",
              isActive ? "text-primary border-b-2 border-primary" : "text-stone-500 hover:text-primary"
            )}
          >
            Studio
          </NavLink>
        </nav>

        <div className="flex items-center gap-4">
          <button className="text-primary scale-95 transition-transform hover:opacity-80">
            <Moon size={20} />
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary-container">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2vQaQA6fSlDmj_WmfD64Ym6o3zuN-cmq9TeKYlxKKYuvAYfPeNcZrf_-jh2uKCh4Cutxn-Gee_FEZiLA_yCWVK9g9jJ_4FgBFOX_o0GxpGThO6MV9prirw9_AhJcwmnrw2o9Iyci3ZSMtFByamTAIYffCvZcIxsCTGvrosn9JPVqXz-_AJTm3OPJADw2NFxkuTzF3aEVqAtX__O2sEXN2tqs2HDeIFHgY8R75S-WTDnpDu4bUBj6gW0iF2hC4XlZ7qZ3GuU7dFeo" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
