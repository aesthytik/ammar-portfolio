"use client";

import Image from "next/image";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-black dark:text-white">
              Ammar Khan
            </h1>
            <p className="text-2xl md:text-3xl text-gray-600 dark:text-gray-400">
              MBA Candidate | Business Operations & Data Analytics
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              MBA candidate at Birmingham City University with experience in SEO, inventory management, 
              and international project coordination. Seeking opportunities in business operations or 
              data-driven support roles with the right to work in the UK.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-6 pt-4">
              <a
                href="https://linkedin.com/in/ammarkhann/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              >
                <FaLinkedin size={32} />
              </a>
              <a
                href="mailto:ammarkhann19@gmail.com"
                className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              >
                <FaEnvelope size={32} />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <a
                href="/Ammar Khan Resume.pdf"
                download
                className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black border-2 border-black dark:border-white hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white transition-all"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border-2 border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <Image
                src="/WhatsApp Image 2025-11-12 at 12.58.53 PM.jpeg"
                alt="Ammar Khan"
                fill
                className="object-cover border-4 border-black dark:border-white"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
