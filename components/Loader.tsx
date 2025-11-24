"use client";

import { useEffect, useState } from "react";

interface LoaderProps {
  onLoadingComplete: () => void;
}

export default function Loader({ onLoadingComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    console.log("Loader component mounted");

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 15 + 5;
        console.log("Loading progress:", newProgress);

        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            console.log("Loading complete, hiding loader");
            setIsVisible(false);
            onLoadingComplete();
          }, 500);
          return 100;
        }
        return newProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white flex items-center justify-center">
      <div className="text-center">

        {/* Animated Logo */}
        <div className="mb-8">
          <div className="text-4xl md:text-6xl font-bold text-black mb-2 animate-pulse">
            THE FRAME
          </div>
          <div className="text-4xl md:text-6xl font-bold text-frame-yellow animate-pulse delay-300">
            THEORY
          </div>
        </div>

        {/* Loading Bar */}
        <div className="w-64 h-1 bg-gray-200 rounded-full overflow-hidden mx-auto">
          <div
            className="h-full bg-frame-yellow transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Loading Text */}
        <div className="text-gray-600 mt-4 text-sm tracking-widest uppercase opacity-70">
          Loading Creative Experience...
        </div>

        {/* Animated Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-frame-yellow rounded-full opacity-40 animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
