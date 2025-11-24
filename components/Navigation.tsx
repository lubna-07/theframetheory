"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';


const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // console.log('Navigation component loaded', { pathname });

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
      // console.log('Scroll detected:', { scrollY: window.scrollY, isScrolled });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/work', label: 'Work' },
    // { href: '/process', label: 'Process' },
    { href: '/testimonials', label: 'Testimonials' },
    // { href: '/team', label: 'Meet the team' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (href: string) => {
    return pathname === href;
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    console.log('Mobile menu closed');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 duration-300 ${scrolled ? 'bg-frame-white/95 backdrop-blur-sm border-b border-frame-gray/20' : 'bg-frame-white'
        }`}
    >
      <div className="container-max">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl lg:text-2xl font-bold text-frame-black hover:text-frame-yellow transition-colors duration-300"
            onClick={handleLinkClick}
          >
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={400}
              height={200}
              priority
              // className="max-h-16 lg:max-h-[110px] w-auto"
            />
          </Link>


          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-300 ${isActive(link.href)
                  ? 'text-frame-yellow'
                  : 'text-frame-black hover:text-frame-yellow'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              setIsOpen(!isOpen);
              console.log('Mobile menu toggled:', !isOpen);
            }}
            className="lg:hidden p-2 text-frame-black hover:text-frame-yellow transition-colors duration-300"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-frame-gray/20 bg-frame-white">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`block text-lg font-medium transition-colors duration-300 ${isActive(link.href)
                    ? 'text-frame-yellow'
                    : 'text-frame-black hover:text-frame-yellow'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;