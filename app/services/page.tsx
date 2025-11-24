"use client";

import { Palette, RefreshCw, Video, Share2, Globe, CheckCircle, Scissors } from 'lucide-react';

export default function Services() {
  console.log('Services page loaded');

  const services = [
    {
      icon: Video,
      title: "Videography & Production",
      description: "Professional video content that tells your story and engages your audience.",
      features: [
        "Corporate and promotional videos",
        "Product demonstrations and tutorials",
        "Social media video content",
        "Event and conference coverage",
        "Post-production and editing"
      ],
      price: "Starting at $1,500"
    },
    {
      icon: Scissors,
      title: "Video Editing",
      description: "High-quality video editing that turns raw footage into scroll-stopping, story-driven content.",
      features: [
        "Social media reels and short-form edits",
        "Corporate and promotional video editing",
        "Color grading and sound design",
        "Motion graphics and animated text",
        "YouTube and long-form content editing"
      ],
      price: "Starting at $800"
    },
    {
      icon: CheckCircle,
      title: "Drone Cinematography",
      description: "Stunning aerial visuals that elevate your brand and capture unique perspectives.",
      features: [
        "Aerial photography and videography",
        "Real estate and property shoots",
        "Event aerial coverage",
        "Travel and tourism promotions",
        "High-resolution drone footage"
      ],
      price: "Starting at $800"
    },
    {
      icon: Palette,
      title: "Brand Identity Design",
      description: "Complete brand identity packages that establish your unique market position.",
      features: [
        "Logo design and brand mark creation",
        "Color palette and typography selection",
        "Brand guidelines and style guides",
        "Business card and stationery design",
        "Brand asset library creation"
      ],
      price: "Starting at $2,500"
    },
    {
      icon: RefreshCw,
      title: "Rebranding & Strategy",
      description: "Transform your existing brand with strategic repositioning and fresh visual identity.",
      features: [
        "Brand audit and market analysis",
        "Competitive research and positioning",
        "New visual identity development",
        "Migration strategy and rollout plan",
        "Employee and customer communication"
      ],
      price: "Starting at $4,000"
    },
    {
      icon: Share2,
      title: "Social Media Management",
      description: "Comprehensive social media strategy and content creation to build your online presence.",
      features: [
        "Content strategy and calendar planning",
        "Daily posting and community management",
        "Graphic design for social posts",
        "Performance tracking and analytics",
        "Paid advertising campaign management"
      ],
      price: "Starting at $800/month"
    },
    {
      icon: Globe,
      title: "Website Design & Development",
      description: "Custom websites that convert visitors into customers with stunning design and functionality.",
      features: [
        "Responsive web design and development",
        "User experience (UX) optimization",
        "Content management system setup",
        "SEO optimization and performance",
        "Ongoing maintenance and support"
      ],
      price: "Starting at $3,500"
    }
  ];

  return (
    <div className="bg-white text-gray-800">

      {/* HERO */}
      <section className="section-padding border-b border-gray-200">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-black">
              OUR <span className="text-frame-yellow">SERVICES</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Comprehensive creative solutions designed to elevate your brand
              and drive meaningful connections with your audience.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-10 border border-gray-200 rounded-xl shadow-md 
                hover:shadow-lg hover:border-frame-yellow/40 transition-all duration-300 group"
              >

                {/* Header */}
                <div className="flex items-start space-x-6 mb-8">
                  <service.icon
                    size={48}
                    className="text-frame-yellow group-hover:scale-110 transition-transform duration-300"
                  />
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-900 text-black">
                      {service.title}
                    </h3>
                    <p className="text-gray-600">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold mb-4 text-gray-800 text-black">What’s Included:</h4>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle size={16} className="text-frame-yellow mt-1" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button */}
                <div className="pt-6 border-t border-gray-200">
                  <button
                    className="px-8 py-3 text-white font-semibold border border-frame-yellow bg-frame-yellow 
                   hover:bg-white hover:text-frame-yellow transition-all duration-300 shadow-md"
                    onClick={() => console.log(`Get Quote clicked for ${service.title}`)}
                  >
                    GET QUOTE
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS (Modal Style Box) */}
      <section className="section-padding">
        <div className="container-max">

          <div className="bg-white border border-gray-200 shadow-lg rounded-2xl p-12">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-black">
                OUR <span className="text-frame-yellow">PROCESS</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Every project follows our proven 3-step methodology to ensure exceptional results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { title: "DISCOVERY", text: "We dive deep into your brand & goals." },
                { title: "CREATION", text: "We bring your vision to life." },
                { title: "DELIVERY", text: "We finalize and support long-term success." }
              ].map((step, i) => (
                <div className="text-center" key={i}>
                  <div className="w-16 h-16 bg-frame-yellow text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                    {i + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-black">{step.title}</h3>
                  <p className="text-gray-600">{step.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-max text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-black">
            READY TO GET <span className="text-frame-yellow">STARTED?</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Let’s discuss your project and create a custom solution that drives real results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-3 text-white font-semibold border border-frame-yellow bg-frame-yellow 
               hover:bg-white hover:text-frame-yellow transition-all duration-300 shadow-md"
            >
              CONTACT US TODAY
            </a>

            <a
              href="/work"
              className="px-8 py-3 text-white font-semibold border border-frame-yellow bg-frame-yellow 
               hover:bg-white hover:text-frame-yellow transition-all duration-300 shadow-md"
            >
              VIEW OUR PORTFOLIO
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
