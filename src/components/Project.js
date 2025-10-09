// src/components/Projects.js
"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link'; // 1. Import the Link component


// 1. Your Project Data
const projects = [
  {
    id: 1,
    title: 'HRM System',
    description: 'A multi-tenant web application built with React and Spring Boot to ease and automate the HR processes.',
    slug: 'hrm-system', // Add this
    image: '/images/project-one.png', // Add your image to the `public/images` folder
    link: '#',
    longDescription: "hrm-system.md",
  },
  {
    id: 2,
    title: 'Diet Planner',
    description: 'A diet planner application to maitntain healthy lifestyle using Python Tkinter and MySQL.',
    slug: 'diet-planner', // Add this
    image: '/images/project-two.png', // Add your image to the `public/images` folder
    link: '#',
    longDescription: "diet-planner.md",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-white p-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-black text-4xl  md:text-4xl font-bold text-center mb-12">My Work</h2>
        
        {/* 2. We map over the projects array to display each one */}
        <div className="space-y-16">
          {projects.map((project, index) => (
            // We've wrapped the project div in a motion.div
            <motion.div
              key={project.id}
              className="flex flex-col md:flex-row gap-8 items-center"
              // Animation properties
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} // Ensures the animation only happens once
              transition={{ duration: 0.5, delay: index * 0.2 }} // Stagger the animation
            >
            {/* <div key={project.id} className="flex flex-col md:flex-row gap-8 items-center"> */}
              {/* Project Image */}
              <div className="md:w-1/2">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  // className="rounded-lg shadow-lg"
                  className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
                />
              {/* </div> */}
              {/* Project Details */}
              {/* <div className="md:w-1/2"> */}
              <div >
                <h3 className="text-black md:text-2xl font-bold mb-2 mt-4">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                {/* <a href={project.link} className="text-violet-950 font-bold hover:underline">
                  View Project →
                </a> */}
                <Link href={`/projects/${project.slug}`} className="text-violet-950 font-bold hover:underline">
                  View Project →
                </Link>
              </div>
            </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}