"use client";

import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-yellow-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <a 
              href="https://indno1.com/?menuId=slots&popup=download" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full max-w-xs block"
              title="Ludo Players Download App"
            >
        <button className="hidden md:flex px-5 py-2 rounded-xl bg-yellow-500 text-black font-semibold glow-gold">
          Download App
        </button></a>

        <div className="flex items-center gap-10">
          <div className="w-14 h-14 rounded-full border border-yellow-500 flex items-center justify-center text-yellow-400 font-bold text-xl glow-gold">
            LP
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#leaderboard">Leaderboard</a>
            <a href="#app">App</a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
           <a 
              href="https://indno1.com?popup=login" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full max-w-xs block"
              title="Ludo Players PLAY NOW"
            >
          <button className="hidden md:flex px-5 py-2 rounded-xl border border-yellow-500/40 text-yellow-400 hover:bg-yellow-500 hover:text-black transition">
            Login
          </button></a>

          <button title="Menu" className="md:hidden text-yellow-400">

            <Menu />
          </button>
        </div>
      </div>
    </header>
  );
}