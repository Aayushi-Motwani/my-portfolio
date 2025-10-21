
// src/app/layout.js
import './globals.css';
import { Space_Grotesk } from 'next/font/google';
import Sidebar from '@/components/Sidebar'; // Import the new Sidebar component

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata = {
  title: 'Aayushi Motwani | Portfolio',
  description: 'The developer portfolio of Aayushi Motwani.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.className} bg-white text-gray-900`}>
        <Sidebar /> {/* Use the Sidebar component here */}

        <main className="flex-1 md:ml-80">
          {children}
        </main>
      </body>
    </html>
  );
}