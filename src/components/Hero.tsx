"use client";

import { motion } from "framer-motion";
import MotionSection from "./MotionSection";

export default function Hero() {
  return (
    <MotionSection
  id="home"
  className="
    relative 
    overflow-hidden 
    bg-black
    border-b 
    border-yellow-500/20
    before:absolute
    before:inset-0
    before:bg-[linear-gradient(rgba(255,196,0,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,196,0,0.06)_1px,transparent_1px)]
    before:bg-[size:50px_50px]
    before:pointer-events-none
  "
>
     <div className="max-w-7xl mx-auto px-6 py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-2xl md:text-3xl lg:text-3xl font-black leading-tight text-white max-w-3xl">
              Ludo Players India – Free Online Multiplayer Ludo Game 2025
            </h1>

            <div className="mt-5 h-1 w-52 bg-yellow-500 rounded-full" />

            <p className="mt-6 max-w-xl text-base leading-7 text-gray-200 font-medium">
              Ludo Players brings the classic Indian board game online with
              smooth multiplayer gameplay, private room codes, random player
              matches, and a free mobile-first experience for all age groups.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="flex justify-center lg:justify-end"
          >
           <a 
              href="https://indno1.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full max-w-xs block"
              title="Ludo Players PLAY NOW"
            >
              <button className="w-full rounded-[20px] bg-yellow-500 px-10 py-4 text-lg font-bold text-white shadow-[0_0_30px_rgba(234,179,8,0.35)] hover:scale-105 transition-transform duration-200 dynamic-pulse">
                PLAY NOW
              </button>
            </a>
          </motion.div>
        </div>
      </div>

    
    </MotionSection>
  );
}