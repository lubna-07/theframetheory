"use client";

import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';

const HeroSection = () => {
  console.log('HeroSection component loaded');

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
      <div className="absolute inset-0">
        {/* Background Image */}
        {/* <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 animate-pulse-slow"
          style={{
            backgroundImage: `url('https://assets.macaly-user-data.dev/rtio40opmm9djcu3pjg36u7q/ycn72nhb2n4h5twz4hwe6cfo/B2_JgDZ8-HJK-uKGpcrdV/tmpzdcgwzy5.webp')`
          }}
        /> */}

        {/* Light White Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/90 to-white/70" />

        {/* Decorative Circles */}
        {/* <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-frame-yellow/20 rounded-full animate-spin-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-frame-yellow/30 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-32 h-32 border border-frame-yellow/20 rounded-full animate-ping"></div>
        </div> */}
      </div>

      {/* Main Content */}
      <div className="container-max section-padding relative z-10">
        <div className="text-center max-w-5xl mx-auto">

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-black leading-tight mb-6 animate-fadeInUp">
            <span className="text-frame-black">WE FRAME</span>
            <br />
            <span className="text-frame-yellow glow-yellow">ICONIC</span>
            <br />
            <span className="text-frame-black">BRAND STORIES</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed animate-fadeInUp">
            From disruptive brands to sleek websites and cinematic edits, we frame your vision with strategy and bold creativity.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 animate-fadeInUp">

            {/* Primary Button */}
            <Link
              href="/work"
              className="flex items-center space-x-2 px-8 py-4
               bg-frame-yellow text-white font-semibold shadow-md 
               transition-all duration-300 group
               hover:bg-white hover:text-frame-yellow"
              onClick={() => console.log('View Our Work button clicked')}
            >
              <span className="transition-colors duration-300 group-hover:text-frame-yellow">
                VIEW OUR WORK
              </span>

              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 
                 group-hover:text-frame-yellow"
              />
            </Link>

            <Link
              href="/contact"
              className="flex items-center space-x-2 px-8 py-4
               bg-frame-yellow text-white font-semibold shadow-md 
               transition-all duration-300 group
               hover:bg-white hover:text-frame-yellow"
              onClick={() => console.log('View Our Work button clicked')}
            >
              <span className="transition-colors duration-300 group-hover:text-frame-yellow">
                START A PROJECT
              </span>

              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 
                 group-hover:text-frame-yellow"
              />
            </Link>
          </div>


          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 animate-fadeInUp">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-frame-yellow mb-2">50+</div>
              <div className="text-sm text-gray-700">Projects Completed</div>
            </div>

            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-frame-yellow mb-2">10+</div>
              <div className="text-sm text-gray-700">Happy Clients</div>
            </div>

            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-frame-yellow mb-2">5</div>
              <div className="text-sm text-gray-700">Years Experience</div>
            </div>

            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-frame-yellow mb-2">24/7</div>
              <div className="text-sm text-gray-700">Support Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-frame-yellow rounded-full flex justify-center">
          <div className="w-1 h-3 bg-frame-yellow rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
