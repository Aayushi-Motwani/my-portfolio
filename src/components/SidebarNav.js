

"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AiFillHome } from "react-icons/ai";
import { BiSolidBinoculars } from "react-icons/bi";
import { PiSmileyBlankFill } from "react-icons/pi";
import { IoMdContact } from "react-icons/io";

const navLinks = [
  { path: '/#home', selector: '#home', text: 'Home', icon: <AiFillHome /> },
  { path: '/#projects', selector: '#projects', text: 'Projects', icon: <BiSolidBinoculars /> },
  { path: '/#about', selector: '#about', text: 'About Me', icon: <PiSmileyBlankFill /> },
  { path: '/#contact', selector: '#contact', text: 'Contact', icon: <IoMdContact /> },
];

export default function SidebarNav() {
  const [activeSection, setActiveSection] = useState('home');
  const pathname = usePathname();

  useEffect(() => {
    // Only set up the observer if we are on the homepage
    if (pathname === '/') {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { threshold: 0.5 }
      );

      navLinks.forEach((link) => {
        const element = document.querySelector(link.selector);
        if (element) {
          observer.observe(element);
        }
      });

      // Cleanup function to disconnect the observer when the component unmounts or the path changes
      return () => observer.disconnect();
    }
  }, [pathname]); // Rerun this effect whenever the pathname changes

  return (
    <nav className="flex flex-col space-y-6">
      {navLinks.map((link) => (
        <Link
          key={link.path}
          href={link.path}
          className={`flex items-center gap-x-4 text-xl transition-colors hover:text-violet-950 ${
            activeSection === link.selector.substring(1) && pathname === '/'
              ? 'font-bold text-violet-950' // Active style only on homepage
              : 'text-gray-600'
          }`}
        >
          {link.icon}
          <span>{link.text}</span>
        </Link>
      ))}
    </nav>
  );
}