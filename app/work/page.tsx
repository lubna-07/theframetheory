"use client";

import { useState, useEffect } from "react";
import { Eye } from "lucide-react";

export default function Work() {
  const [filter, setFilter] = useState("all");
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

 useEffect(() => {
  if (selectedVideo?.includes("instagram.com")) {
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }
}, [selectedVideo]);


  // Disable scroll when modal is open
  useEffect(() => {
    if (selectedVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [selectedVideo]);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "video", label: "Videography" },
    { id: "social", label: "Social Media" },
    { id: "editing", label: "Video Editing" },
  ];

  const projects = [
    {
      id: 1,
      title: "Launch Video Production for Xthrive HSR",
      category: "video",
      description:
        "End-to-end video production and post-production for the launch video of Xthrive, a premium strength and conditioning gym.",
      image: "/images/xthrive.jpg",
      tags: ["Video Production", "Content Creation"],
      year: "2024",
      videoUrl: "https://www.youtube.com/embed/EzJ9Coak5eI",
    },
    {
      id: 2,
      title: "DS2 Turnkey Docuseries Production",
      category: "video",
      description:
        "Crafted a docuseries-style production for DS2 Turnkey Solutions, capturing behind-the-scenes moments and the journey of every project.",
      image: "/images/ds2.jpg",
      tags: ["Video Production", "Content Creation", "Video Editing"],
      year: "2025",
      videoUrl: "https://www.youtube.com/embed/kvadUU9aYlQ",
    },
    {
      id: 3,
      title: "Auto Expo Coverage – 8th Mile RVCE",
      category: "video",
      description:
        "Comprehensive event production and post-production for the Auto Expo hosted during RVCE’s flagship event 8th Mile 2023.",
      image: "/images/expo.png",
      tags: ["Video Production", "Video Editing"],
      year: "2023",
      videoUrl: "https://www.youtube.com/embed/sewLxH3yaZg",
    },
    {
      id: 4,
      title: "Website Intro Video – Xthrive HSR",
      category: "video",
      description:
        "A cinematic introductory video for Xthrive’s website, designed to enhance first impressions and client onboarding.",
      image: "/images/website.jpg",
      tags: ["Video Production", "Content Creation", "Video Editing"],
      year: "2024",
      videoUrl: "https://www.youtube.com/embed/fvCtrq9P2_w",
    },
    {
      id: 5,
      title: "DJ Night Coverage – 8th Mile RVCE",
      category: "video",
      description: "Event Coverage and Post-production for DJ Night, 2023.",
      image: "/images/dj.jpg",
      tags: ["Video Production", "Video Editing"],
      year: "2023",
      videoUrl: "https://www.youtube.com/embed/UmA2VuaEA9k",
    },
    {
      id: 6,
      title: "Fashion Show Coverage – RVCE",
      category: "video",
      description:
        "End-to-end Event Coverage and Post-Production for the 2023 Fashion Show.",
      image: "/images/fashion-show.jpg",
      tags: ["Video Production", "Video Editing"],
      year: "2023",
      videoUrl: "https://www.youtube.com/embed/tpetqxUq94I",
    },
    {
      id: 7,
      title: "Social Media Management – Xthrive",
      category: "social",
      description:
        "Complete Social Media Content Creation & Management for Xthrive.",
      image: "/images/xthrive-social.png",
      tags: ["Social Media", "Content Creation"],
      year: "Active",
      videoUrl: "https://www.instagram.com/reel/DRTEIKKk5fi/?igsh=bHY5MTJxcXlhb3Rt",
    },
    {
      id: 8,
      title: "Social Media Content – DS2 Turnkey",
      category: "social",
      description:
        "Full-cycle Social Media content strategy, production and editing.",
      image: "/images/social-dome.png",
      tags: ["Social Media", "Content Creation"],
      year: "Active",
      videoUrl: "https://www.instagram.com/reel/DQb1BfAk--k/",
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="bg-frame-white text-frame-black">

      {/* HERO */}
      <section className="section-padding border-b border-frame-gray/10">
        <div className="container-max text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">
            OUR <span className="text-frame-yellow">WORK</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A showcase of our finest projects across videography, social media
            content, and event production.
          </p>
        </div>
      </section>

      {/* FILTER BUTTONS */}
      <section className="border-b border-frame-gray/10">
        <div className="container-max flex flex-wrap justify-center gap-4 py-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-3 font-medium transition-all duration-300 shadow-sm ${
                filter === category.id
                  ? "bg-frame-yellow text-frame-white shadow-md"
                  : "bg-white text-frame-yellow border border-frame-yellow hover:bg-frame-yellow/10"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </section>

      {/* PROJECT GRID */}
      <section className="section-padding">
        <div className="container-max grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white border border-frame-gray/20 hover:border-frame-yellow/60 transition rounded-lg overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  className="object-cover w-full h-full"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <button
                    className="bg-frame-yellow text-frame-black px-4 py-2 font-semibold flex items-center gap-2"
                    onClick={() => setSelectedVideo(project.videoUrl)}
                  >
                    <Eye size={16} /> VIEW PROJECT
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold group-hover:text-frame-yellow transition">
                    {project.title}
                  </h3>
                  <span className="text-xs bg-frame-yellow/10 px-2 py-1 rounded">
                    {project.year}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mt-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs bg-frame-yellow/10 px-2 py-1 border border-frame-yellow/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL WITH ENHANCEMENTS */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-3xl mx-auto">

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-10 right-0 text-white text-3xl font-bold"
            >
              ×
            </button>

            <div className="aspect-w-16 aspect-h-9 bg-black">

              {/* YOUTUBE */}
              {(selectedVideo.includes("youtube.com") ||
                selectedVideo.includes("youtu.be")) && (
                <div className="w-full aspect-video">
                  <iframe
                    src={selectedVideo}
                    className="w-full h-full rounded-lg"
                    allowFullScreen
                  />
                </div>
              )}

              {/* INSTAGRAM */}
              {selectedVideo.includes("instagram.com") && (
                <blockquote
                  className="instagram-media w-full mx-auto"
                  data-instgrm-permalink={selectedVideo}
                  data-instgrm-version="14"
                ></blockquote>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
