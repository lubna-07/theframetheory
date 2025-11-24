"use client";

import { Instagram, Twitter, Linkedin, Mail, Phone, MapPin, Youtube } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  const socialLinks = [
    // { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: 'https://www.linkedin.com/company/theframetheory/', label: 'LinkedIn' },
    { icon: Youtube, href: 'https://youtube.com/@theframetheory-b6p3z?si=R_xUJ03b2jjkv0dL', label: 'YouTube' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-frame-white border-t border-frame-gray/20">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

          {/* ABOUT */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-frame-yellow">
              THE FRAME THEORY
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              A creative studio specializing in videography, Editing, branding, social media management,
              and digital experiences that captivate and convert.
            </p>
          </div>

          {/* CONTACT */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-frame-yellow mb-4">
              Contact
            </h4>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-600 hover:text-frame-yellow transition-colors duration-300">
                <MapPin size={16} />
                <span className="text-sm">Bengaluru, Karnataka</span>
              </div>

              <div className="flex items-center space-x-3 text-gray-600 hover:text-frame-yellow transition-colors duration-300">
                <Mail size={16} />
                <a href="mailto:theframetheoryofficial@gmail.com" className="text-sm">
                  theframetheoryofficial@gmail.com
                </a>
              </div>

              <div className="flex items-center space-x-3 text-gray-600 hover:text-frame-yellow transition-colors duration-300">
                <Phone size={16} />
                <a href="tel:+918861817682" className="text-sm">
                  +91 8861817682
                </a>
              </div>
            </div>
          </div>

          {/* SERVICES */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-frame-yellow mb-4">
              Services
            </h4>

            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-frame-yellow transition-colors duration-300 cursor-pointer">
                Videography & Production
              </li>
              <li className="hover:text-frame-yellow transition-colors duration-300 cursor-pointer">
                Videography Editing
              </li>
              <li className="hover:text-frame-yellow transition-colors duration-300 cursor-pointer">
                Website Design & Development
              </li>
              <li className="hover:text-frame-yellow transition-colors duration-300 cursor-pointer">
                Brand Identity Design
              </li>
              {/* <li className="hover:text-frame-yellow transition-colors duration-300 cursor-pointer">
                Rebranding & Strategy
              </li>
              <li className="hover:text-frame-yellow transition-colors duration-300 cursor-pointer">
                Social Media Management
              </li> */}
            </ul>
          </div>

          {/* SOCIAL */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-frame-yellow mb-4">
              Follow Us
            </h4>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-frame-white/5 border border-gray-600/30 rounded-none flex items-center justify-center text-gray-600 hover:text-frame-yellow hover:border-frame-yellow transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>

            <p className="text-xs text-gray-600 mt-4">
              Connect with us for the latest updates and creative insights.
            </p>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="w-full border-t border-frame-gray/20 mt-12 pt-8 pb-8 px-6 md:px-12 lg:px-28">
          <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">

            <p className="text-sm text-gray-600">
              © {currentYear} The Frame Theory. All rights reserved.
            </p>

            <div className="flex space-x-6 text-sm text-gray-600">
              <a href="#" className="hover:text-frame-yellow transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-frame-yellow transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="hover:text-frame-yellow transition-colors duration-300">
                Cookies
              </a>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
