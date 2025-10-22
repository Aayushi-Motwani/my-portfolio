
// src/components/Sidebar.js
"use client";

import { useState } from 'react';
import Image from 'next/image';
import SidebarNav from '@/components/SidebarNav';
import { SiLinkedin, SiGithub, SiGmail } from "react-icons/si";
import { IoDocumentText } from "react-icons/io5";
import { AiOutlineClose } from "react-icons/ai";
// 1. Import motion and AnimatePresence for animations
import { motion, AnimatePresence } from 'framer-motion';

export default function Sidebar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* --- SIDEBAR / HEADER (Desktop View) --- */}
      <aside 
        className="
          flex flex-row justify-between items-center p-4 border-b bg-white
          md:flex-col md:fixed md:w-80 md:h-screen md:p-8 md:border-r md:border-b-0
        "
      >
        <div className="flex items-center md:flex-col">
          <Image
            src="/images/your-avatar2.png"
            alt="Aayushi"
            width={160}
            height={160}
            className="w-16 h-16 md:w-40 md:h-40 rounded-full object-cover md:mb-12"
          />
          <div className="hidden md:block">
            <SidebarNav />
          </div>
        </div>
        <div className="hidden md:block">
          <div className="flex space-x-5 text-3xl text-gray-500">
                  <a href="https://www.linkedin.com/in/aayushi-motwani-71b1872b6/" target="_blank" rel="noopener noreferrer" className="hover:text-violet-950"><SiLinkedin/></a>
                  <a href="https://github.com/Aayushi-Motwani" target="_blank" rel="noopener noreferrer" className="hover:text-violet-950"><SiGithub/></a>
                  <a href="https://1drv.ms/i/c/d24006f0d4368d17/ESAvr_dP279Ou76mSL_UoyQBNUfq2VnxupMJ8i1fgIZx-A?e=B0yVW0" target="_blank" rel="noopener noreferrer" className="hover:text-violet-950"><IoDocumentText/></a>
                  <a href="https://mail.google.com/mail/u/0/#inbox?compose=DmwnWtMhGTTvLVSJzFPWdVHKFqrgkbDQgHvLVQQVLXvzgxFRMwMVQccLKSzhtDzpfSrsxdnXpWGB" target="_blank" rel="noopener noreferrer" className="hover:text-violet-950"><SiGmail/></a>
          </div>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(true)} className="text-black text-3xl">
            ☰
          </button>
        </div>
      </aside>

      {/* --- MOBILE MENU --- */}
      {/* 2. AnimatePresence allows the menu to animate when it's closed */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* 3. Semi-transparent backdrop that closes the menu when clicked */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            />
            
            {/* 4. The sliding menu panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 h-full w-3/4 max-w-sm bg-white z-50 p-8 flex flex-col md:hidden"
            >
              <div className="flex justify-end mb-8">
                <button onClick={() => setIsMenuOpen(false)} className="text-3xl">
                  <AiOutlineClose />
                </button>
              </div>
              <div onClick={() => setIsMenuOpen(false)} className="flex flex-col items-start flex-grow gap-y-8">
                <SidebarNav />
                <div className="flex space-x-6 text-3xl text-gray-500">
                 <a href="https://www.linkedin.com/in/aayushi-motwani-71b1872b6/" target="_blank" rel="noopener noreferrer" className="hover:text-violet-950"><SiLinkedin/></a>
                  <a href="https://github.com/Aayushi-Motwani" target="_blank" rel="noopener noreferrer" className="hover:text-violet-950"><SiGithub/></a>
                  <a href="https://drive.google.com/drive/folders/1kFf5iO6JaXdYGOiVNAJDK88YWcDgGBLn?usp=sharing" target="_blank" rel="noopener noreferrer" className="hover:text-violet-950"><IoDocumentText/></a>
                  <a href="mailto:..." target="_blank" rel="noopener noreferrer" className="hover:text-violet-950"><SiGmail/></a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}