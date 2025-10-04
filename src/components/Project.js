// src/components/Projects.js
"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';

// 1. Your Project Data
const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce website built with Next.js and Stripe for payments.',
    image: '/images/project-one.png', // Add your image to the `public/images` folder
    link: '#',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A responsive task management application to help users stay organized.',
    image: '/images/project-two.png', // Add your image to the `public/images` folder
    link: '#',
  },
];

export default function Projects() {
  return (
    <section className="bg-white p-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">My Work</h2>
        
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
                  className="rounded-lg shadow-lg"
                />
              {/* </div> */}
              {/* Project Details */}
              <div className="md:w-1/2">
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <a href={project.link} className="text-violet-950 font-bold hover:underline">
                  View Project →
                </a>
              </div>
            </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}