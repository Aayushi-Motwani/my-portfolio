// // src/app/projects/[slug]/page.js

// // We need to import the project data here as well.
// // In a real app, this might come from a database or CMS.
// const projects = [
//   {
//     id: 1,
//     title: 'HRM System',
//     description: 'A multi-tenant web application built with React and Spring Boot to ease and automate the HR processes.',
//     slug: 'hrm-system', // Add this
//     image: '/images/project-one.png', // Add your image to the `public/images` folder
//     link: '#',
//     longDescription: "hrm-system.md",
//   },
//  {
//     id: 2,
//     title: 'Diet Planner',
//     description: 'A diet planner application to maitntain healthy lifestyle using Python Tkinter and MySQL.',
//     slug: 'diet-planner', // Add this
//     image: '/images/project-two.png', // Add your image to the `public/images` folder
//     link: '#',
//     longDescription: "diet-planner.md",
//   },
// ];

// export default function ProjectDetail({ params }) {
//   // Find the project that matches the slug from the URL
//   const project = projects.find(p => p.slug === params.slug);

//   // If no project is found, you can show a 404 page or a message
//   if (!project) {
//     return <div>Project not found</div>;
//   }

//   return (
//     <div className="p-8 md:p-16">
//       <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
//       <p className="text-gray-600 mb-8">{project.description}</p>
//       {/* You can add more details, images, etc. here */}
      
//     </div>
//   );
// }

// ====================8/10/25===========================

// src/app/projects/[slug]/page.js
import Image from 'next/image';
import Link from 'next/link';
import fs from 'fs'; // For reading files
import path from 'path'; // For creating file paths
import { marked } from 'marked'; // For converting Markdown to HTML

// The duplicated projects array (as you have it)
const projects = [
  {
    id: 1,
    title: 'HRM System',
    description: 'A multi-tenant web application built with React and Spring Boot to ease and automate the HR processes.',
    slug: 'hrm-system',
    image: '/images/project-one.png',
    longDescription: "hrm-system.md",
  },
  {
    id: 2,
    title: 'Diet Planner',
    description: 'A diet planner application to maintain a healthy lifestyle using Python Tkinter and MySQL.',
    slug: 'diet-planner',
    image: '/images/project-two.png',
    longDescription: "diet-planner.md",
  },
];

// We need to make this an 'async' function to read the file
export default async function ProjectDetail({ params }) {
  const project = projects.find(p => p.slug === params.slug);

  if (!project) {
    return <div>Project not found</div>;
  }
  
  // --- NEW LOGIC STARTS HERE ---
  // 1. Create the full path to the markdown file
  const filePath = path.join(process.cwd(), 'src/project-content', project.longDescription);
  
  // 2. Read the content of the file
  const markdownContent = fs.readFileSync(filePath, 'utf8');
  
  // 3. Convert the markdown content to HTML
  const htmlContent = await marked(markdownContent);
  // --- NEW LOGIC ENDS HERE ---

  return (
    <div className="min-h-screen p-8 bg-white md:p-16">
      <div className="max-w-4xl mx-auto">
        <Link href="/#projects" className="text-gray-500 hover:text-violet-950 mb-8 inline-block">
          &larr; Back to Projects
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-5xl text-black font-bold mb-2">{project.title}</h1>
        </div>

        <div className="mb-12">
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={800}
            className="rounded-lg shadow-xl"
          />
        </div>
        
        {/* We now render the HTML content from the markdown file */}
        <div 
          className="prose lg:prose-xl text-gray-700 mx-auto mb-4"
          dangerouslySetInnerHTML={{ __html: htmlContent }} 
        />
      </div>
      <div className='text-center'>
      <a 
          href="https://drive.google.com/drive/folders/1kFf5iO6JaXdYGOiVNAJDK88YWcDgGBLn?usp=sharing"
          className="inline-block bg-violet-950 text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-violet-800 transition-colors"
        >
          See Here
        </a>
        </div>
    </div>
  );
}