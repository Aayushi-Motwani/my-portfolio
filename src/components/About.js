// src/components/About.js
"use client";
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiJavascript, SiSpringboot, SiMysql, SiPostgresql } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { TbBrandMysql } from "react-icons/tb";


const skills = [
  { name: 'JavaScript', icon: <SiJavascript/> },
  { name: 'React', icon: <FaReact/> },
  { name: 'Next.js', icon: <SiNextdotjs/> },
  { name: 'Spring Boot', icon: <SiSpringboot/> },
  { name: 'MySQL', icon: <TbBrandMysql/> },
  { name: 'Postgresql ', icon: <BiLogoPostgresql /> },
];

export default function About() {
  return (
    <motion.section 
        id="about"
      className="bg-gray-50 p-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-black text-4xl font-bold text-center mb-8">About Me</h2>
        <p className="text-lg text-gray-700 text-center max-w-2xl mx-auto mb-12">
          I&apos;m a passionate developer with a love for creating clean, intuitive, and performant web applications. My journey in tech is driven by a desire to solve problems and build beautiful digital experiences.
        </p>
        
        <h3 className="text-black text-3xl font-bold text-center mb-8">My Skills</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-5xl text-violet-950 mb-4">{skill.icon}</div>
              <p className="text-black font-semibold">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}