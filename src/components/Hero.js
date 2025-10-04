

// ==========================03/10/25====================================

// src/components/Hero.js
// "use client";
// import { motion } from 'framer-motion';

// export default function Hero() {
//   return (
//     // Use Flexbox to center the content vertically
//     // <section className="min-h-screen flex justify-center top-50 mt-50 p-20 pt-100">
//     <section className="min-h-screen flex items-center justify-center">

//       <div>
//         {/* Line 1 */}
//         <div className="flex items-baseline space-x-4 mb-4">
//           <span className="text-xl text-gray-400">01</span>
//           <motion.h1 
//             className="text-6xl font-normal"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             &lt;Hello, I'm <span className="text-violet-950">Aayushi!</span>&gt;
//           </motion.h1>
//         </div>

//         {/* Line 2 */}
//         <div className="flex items-baseline space-x-4 mb-4">
//           <span className="text-xl text-gray-400">02</span>
//           <motion.h1 
//             className="text-6xl font-normal"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//           >
//             &lt;I <span className="text-violet-950">design</span> and develop
//           </motion.h1>
//         </div>
        
//         {/* Line 3 */}
//         <div className="flex items-baseline space-x-4 mb-8">
//           <span className="text-xl text-gray-400">03</span>
//           <motion.h1 
//             className="text-6xl font-normal"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.4 }}
//           >
//             websites and applications&gt;
//           </motion.h1>
//         </div>

//         <motion.p 
//           className="text-lg text-gray-600"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.5, delay: 0.6 }}
//         >
//           I also design your brand image, logo...
//         </motion.p>
//       </div>
//     </section>
//   );
// }

// src/app/layout.js
// ... (imports are the same)

// src/components/Hero.js
// "use client";
// import { motion } from 'framer-motion';

// export default function Hero() {
//   return (
//     // The key is min-h-screen (make it as tall as the screen) and items-center (center vertically)
//     <section className="min-h-screen flex items-center justify-center">
//       <div>
//         {/* Line 1 */}
//         {/* Added mb-4 (margin-bottom) for spacing */}
//         <div className="flex items-baseline space-x-4 mb-4"> 
//           <span className="text-xl text-gray-400">01</span>
//           <motion.h1 
//             className="text-6xl font-bold" // Changed back to bold for impact
//             // ... animation props are the same
//           >
//             &lt;Hello, I'm <span className="text-violet-950">Aayushi!</span>&gt;
//           </motion.h1>
//         </div>

//         {/* Line 2 */}
//         {/* Added mb-4 (margin-bottom) for spacing */}
//         <div className="flex items-baseline space-x-4 mb-4">
//           <span className="text-xl text-gray-400">02</span>
//           <motion.h1 
//             className="text-6xl font-bold"
//             // ... animation props are the same
//           >
//             &lt;I <span className="text-violet-950">design</span> and develop
//           </motion.h1>
//         </div>
        
//         {/* Line 3 */}
//         {/* Added mb-8 (a larger margin) to space it from the paragraph */}
//         <div className="flex items-baseline space-x-4 mb-8">
//           <span className="text-xl text-gray-400">03</span>
//           <motion.h1 
//             className="text-6xl font-bold"
//             // ... animation props are the same
//           >
//             websites and applications&gt;
//           </motion.h1>
//         </div>

//         <motion.p 
//           className="text-lg text-gray-600"
//           // ... animation props are the same
//         >
//           I also design your brand image, logo...
//         </motion.p>
//       </div>
//     </section>
//   );
// }

// src/components/Hero.js
"use client";
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    // <section className="min-h-screen flex items-center justify-center">
    <section className="min-h-screen w-full flex items-center justify-center">
      <div>
        <div className="flex items-baseline space-x-4 mb-4"> 
          <span className="text-xl text-gray-400">01</span>
          <motion.h1 
            className="text-6xl font-bold"
            // ADD THESE PROPS BACK
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            &lt;Hello, I'm <span className="text-violet-950">Aayushi!</span>&gt;
          </motion.h1>
        </div>

        <div className="flex items-baseline space-x-4 mb-4">
          <span className="text-xl text-gray-400">02</span>
          <motion.h1 
            className="text-6xl font-bold"
            // ADD THESE PROPS BACK
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            &lt;I <span className="text-violet-950">design</span> and develop
          </motion.h1>
        </div>
        
        <div className="flex items-baseline space-x-4 mb-8">
          <span className="text-xl text-gray-400">03</span>
          <motion.h1 
            className="text-6xl font-bold"
            // ADD THESE PROPS BACK
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            websites and applications&gt;
          </motion.h1>
        </div>

        <motion.p 
          className="text-lg text-gray-600"
          // ADD THESE PROPS BACK
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          I also design your brand image, logo...
        </motion.p>
      </div>
    </section>
  );
}