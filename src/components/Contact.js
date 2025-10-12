// src/components/Contact.js
"use client";
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <motion.section 
      id="contact"
      className="bg-white p-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-black text-4xl font-bold mb-4">Get in Touch</h2>
        <p className="text-lg text-gray-700 mb-8">
          I&apos;m always open to discussing new projects or opportunities. Feel free to reach out!
        </p>
        <a 
          href="mailto:motwaniaayushi440@gmail.com"
          className="inline-block bg-violet-950 text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-violet-800 transition-colors"
        >
          Say Hello
        </a>
      </div>
    </motion.section>
  );
}