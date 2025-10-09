// // src/components/SidebarNav.js
// "use client"; // This is now a Client Component

// import { useState, useEffect } from 'react';
// import { AiFillHome } from "react-icons/ai";
// import { BiSolidBinoculars } from "react-icons/bi";
// import { PiSmileyBlankFill } from "react-icons/pi";
// import { IoMdContact } from "react-icons/io";

// import Link from 'next/link';

// const navLinks = [
//   { href: '/#home', text: 'Home', icon: <AiFillHome /> },
//   { href: '/#projects', text: 'Projects', icon: <BiSolidBinoculars /> },
//   { href: '/#about', text: 'About Me', icon: <PiSmileyBlankFill /> },
//   { href: '/#contact', text: 'Contact', icon: <IoMdContact /> },
// ];

// export default function SidebarNav() {
//   const [activeSection, setActiveSection] = useState('home');

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//     //   { rootMargin: '-30% 0px -70% 0px' } // Triggers when a section is in the middle of the screen
//     { threshold: 0.5 }
//     );

//     navLinks.forEach((link) => {
//       const element = document.querySelector(link.href);
//       if (element) {
//         observer.observe(element);
//       }
//     });

//     return () => observer.disconnect(); // Cleanup on component unmount
//   }, []);

//   return (
//     <nav className="flex flex-col space-y-6">
//       {navLinks.map((link) => (
//         // <a
//         //   key={link.href}
//         //   href={link.href}
//         //   className={`flex items-center gap-x-4 text-xl transition-colors hover:text-violet-950 ${
//         //     activeSection === link.href.substring(1)
//         //       ? 'font-bold text-violet-950' // Active style
//         //       : 'text-gray-600' // Inactive style
//         //   }`}
//         // >
//         //   {link.icon}
//         //   <span>{link.text}</span>
//         // </a>
//           <Link
//           key={link.href}
//           href={link.href}
//           className={`flex items-center gap-x-4 text-xl transition-colors hover:text-violet-950 ${
//             activeSection === link.href.substring(2) // Updated to substring(2) because of the "/#"
//               ? 'font-bold text-violet-950'
//               : 'text-gray-600'
//           }`}
//         >
//           {link.icon}
//           <span>{link.text}</span>
//         </Link>
//       ))}
//     </nav>
//   );
// }

// ===========================================================================

// src/components/SidebarNav.js
// "use client";

// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { AiFillHome } from "react-icons/ai";
// import { BiSolidBinoculars } from "react-icons/bi";
// import { PiSmileyBlankFill } from "react-icons/pi";
// import { IoMdContact } from "react-icons/io";

// // --- CHANGE #1: Updated the data structure ---
// // We now have a 'path' for the Link and a 'selector' for querySelector
// const navLinks = [
//   { path: '/#home', selector: '#home', text: 'Home', icon: <AiFillHome /> },
//   { path: '/#projects', selector: '#projects', text: 'Projects', icon: <BiSolidBinoculars /> },
//   { path: '/#about', selector: '#about', text: 'About Me', icon: <PiSmileyBlankFill /> },
//   { path: '/#contact', selector: '#contact', text: 'Contact', icon: <IoMdContact /> },
// ];

// export default function SidebarNav() {
//   const [activeSection, setActiveSection] = useState('home');

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       { threshold: 0.5 }
//     );

//     navLinks.forEach((link) => {
//       // --- CHANGE #2: Use the valid 'selector' ---
//       const element = document.querySelector(link.selector);
//       if (element) {
//         observer.observe(element);
//       }
//     });

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <nav className="flex flex-col space-y-6">
//       {navLinks.map((link) => (
//         <Link
//           key={link.path}
//           href={link.path} // --- CHANGE #3: Use the 'path' for navigation ---
//           className={`flex items-center gap-x-4 text-xl transition-colors hover:text-violet-950 ${
//             activeSection === link.selector.substring(1) // --- CHANGE #4: Use the 'selector' for the active check ---
//               ? 'font-bold text-violet-950'
//               : 'text-gray-600'
//           }`}
//         >
//           {link.icon}
//           <span>{link.text}</span>
//         </Link>
//       ))}
//     </nav>
//   );
// }

// =====================================================================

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