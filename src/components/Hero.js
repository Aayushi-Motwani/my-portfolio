// "use client";
// import { motion } from 'framer-motion';

// export default function Hero() {
//   return (
//     // <section className="min-h-screen flex items-center justify-center">
//     <section id="home" className="min-h-screen w-full flex items-center justify-center">
//       <div>
//         <div className="flex items-baseline space-x-4 mb-4"> 
//           <span className="text-xl text-gray-400">01</span>
//           <motion.h1 
//             // className="text-6xl font-bold"
//               className="text-5xl md:text-6xl font-bold"
//             // ADD THESE PROPS BACK
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             {/* &lt;Hello, I'm <span className="text-violet-950">Aayushi!</span>&gt;
//           </motion.h1> */}
//             &lt;Hello, I'm <span className="text-violet-950">Aayushi!</span>&gt;
//           </motion.h1>
//         </div>

//         <div className="flex items-baseline space-x-4 mb-4">
//           <span className="text-xl text-gray-400">02</span>
//           <motion.h1 
//             className="text-6xl font-bold"
//             // ADD THESE PROPS BACK
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//           >
//             &lt;I <span className="text-violet-950">design</span> and develop
//           </motion.h1>
//         </div>
        
//         <div className="flex items-baseline space-x-4 mb-8">
//           <span className="text-xl text-gray-400">03</span>
//           <motion.h1 
//             className="text-6xl font-bold"
//             // ADD THESE PROPS BACK
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.4 }}
//           >
//             websites and applications&gt;
//           </motion.h1>
//         </div>

//         <motion.p 
//           className="text-lg text-gray-600"
//           // ADD THESE PROPS BACK
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, delay: 0.6 }}
//         >
//           {/* I also design your brand image, logo... */}
//         </motion.p>
//       </div>
//     </section>
//   );
// }

// =================================================================================

"use client";
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen bg-white w-full flex items-center justify-center">
      {/* Added responsive padding: less on mobile, more on desktop */}
      <div className="p-4 md:p-8">
        
        {/* Line 1 */}
        <div className="flex items-baseline space-x-4 mb-4"> 
          {/* Responsive text for the number */}
          <span className="text-lg md:text-xl text-gray-400">01</span>
          <motion.h1 
            // Responsive text for the heading
            className="text-4xl text-black md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            &lt;Hello, I&apos;m <span className="text-violet-900 md:text-violet-950">Aayushi!</span>&gt;
          </motion.h1>
        </div>

        {/* Line 2 */}
        <div className="flex items-baseline space-x-4 mb-4">
          <span className="text-lg md:text-xl text-gray-400">02</span>
          <motion.h1 
            className="text-4xl text-black md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            &lt;I <span className="text-violet-900 md:text-violet-950">design</span> and <span className="text-violet-900 md:text-violet-950">develop</span>
          </motion.h1>
        </div>
        
        {/* Line 3 */}
        <div className="flex items-baseline space-x-4 mb-8">
          <span className="text-lg md:text-xl text-gray-400">03</span>
          <motion.h1 
            className="text-4xl text-black md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            websites and applications&gt;
          </motion.h1>
        </div>

        <motion.p 
          // Responsive text for the paragraph
          className="text-base md:text-lg text-gray-600"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          {/* I also design your brand image, logo... */}
        </motion.p>
      </div>
    </section>
  );
}