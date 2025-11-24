"use client";

import Link from 'next/link';
import { Palette, Video, Share2, Globe, RefreshCw, ArrowRight } from 'lucide-react';

const ServicesTeaser = () => {
  console.log('ServicesTeaser component loaded');

  const services = [
    {
      icon: Video,
      title: "Videography & Production",
      description: "Creating compelling visual stories through professional videography and post-production excellence.",
    },
    {
      icon: Globe,
      title: "Website Design",
      description: "Designing and developing responsive websites that convert visitors into customers.",
    },
    {
      icon: Palette,
      title: "Brand Identity Design",
      description: "Crafting unique visual identities that capture your brand's essence and resonate with your target audience.",
    }
  ];

  return (
    <section className="bg-[#F2F2F2] section-padding border-t border-gray-200">

      {/* 🌟 Wrapper Card */}
      <div className="container-max">
        <div className="bg-white shadow-xl rounded-2xl p-10 md:p-14 lg:p-16 border border-gray-100">

          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-frame-black mb-6">
              OUR <span className="text-frame-yellow">SERVICES</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We offer a comprehensive suite of creative services designed to elevate your brand
              and drive meaningful connections with your audience.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white border border-gray-200 p-8 rounded-xl hover:border-frame-yellow/50 hover:shadow-md transition-all duration-300"
                onClick={() => console.log(`Service clicked: ${service.title}`)}
              >
                <div className="mb-6">
                  <service.icon
                    size={48}
                    className="text-frame-yellow group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <h3 className="text-xl font-semibold text-frame-black mb-4 group-hover:text-frame-yellow transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            ))}

            {/* CTA Card */}
            {/* <div className="group bg-frame-yellow/10 border border-frame-yellow/30 p-8 rounded-xl hover:bg-frame-yellow hover:text-frame-black transition-all duration-300 cursor-pointer">
              <div className="mb-6">
                <ArrowRight
                  size={48}
                  className="text-frame-yellow group-hover:text-frame-black group-hover:scale-110 transition-all duration-300"
                />
              </div>

              <h3 className="text-xl font-semibold text-frame-yellow group-hover:text-frame-black mb-4 transition-colors duration-300">
                Explore All Services
              </h3>

              <p className="text-gray-600 group-hover:text-frame-black/80 leading-relaxed text-sm transition-colors duration-300">
                Discover our complete range of creative services and find the perfect solution for your brand.
              </p>
            </div> */}
          </div>

          {/* <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 px-8 py-4
               bg-frame-yellow text-white font-semibold 
               shadow-md transition-all duration-300 group
               hover:bg-white hover:text-frame-yellow"
            >
              <span className="transition-colors duration-300 group-hover:text-frame-yellow">
                VIEW ALL SERVICES
              </span>

              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 
                 group-hover:text-frame-yellow"
              />
            </Link>
          </div> */}


        </div>
      </div>

    </section>
  );
};

export default ServicesTeaser;
