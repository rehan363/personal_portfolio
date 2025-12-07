'use client'

import Link from 'next/link'
import { ArrowDown, Download } from 'lucide-react'

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-black"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Greeting */}
        <div className="mb-6 animate-fade-in">
          <span className="text-lg md:text-xl text-gray-600 dark:text-gray-400">
            Hi, my name is
          </span>
        </div>

        {/* Main Name */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up">
          <span className="block">Rehan</span>
          <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Ahmed
          </span>
        </h1>

        {/* Tagline */}
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-gray-800 dark:text-gray-200 mb-6 animate-fade-in-up delay-200">
          Full Stack Developer
        </h2>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-300">
          I build amazing web experiences with modern technologies.
          Passionate about creating clean, efficient, and user-friendly applications.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-up delay-400">
          <Link
            href="#projects"
            className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            View My Work
          </Link>
          
          <Link
            href="#contact"
            className="px-8 py-4 border-2 border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 rounded-lg font-semibold text-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 transform hover:scale-105"
          >
            Get In Touch
          </Link>

          <a
            href="/resume.pdf"
            download
            className="px-8 py-4 flex items-center gap-2 text-gray-700 dark:text-gray-300 rounded-lg font-semibold text-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
          >
            <Download className="w-5 h-5" />
            Resume
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <a 
            href="#about" 
            className="flex flex-col items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  )
}