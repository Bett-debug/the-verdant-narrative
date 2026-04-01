import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />
      <main className="md:ml-64 pt-24 min-h-screen">
        <Outlet />
        <footer className="w-full py-12 px-8 bg-stone-50">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center border-t border-primary/5 pt-8">
            <div className="flex flex-col gap-2 text-center md:text-left mb-8 md:mb-0">
              <span className="font-bold text-primary text-xl tracking-tight">The Digital Arboretum</span>
              <p className="text-sm tracking-wide text-stone-400">© 2024 The Digital Arboretum. Grown with algorithmic precision.</p>
            </div>
            <div className="flex gap-8">
              <a href="#" className="text-sm tracking-wide text-stone-400 hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="text-sm tracking-wide text-stone-400 hover:text-primary transition-colors">Colophon</a>
              <a href="#" className="text-sm tracking-wide text-stone-400 hover:text-primary transition-colors underline decoration-primary">Instagram</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
