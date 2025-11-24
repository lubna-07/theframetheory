"use client";

import { Palette, RefreshCw, Video, Share2, Star, Globe, CheckCircle } from 'lucide-react';
import Image from 'next/image';

export default function Team() {
    console.log('Team page loaded');

    const testimonials = [
        {
            id: 1,
            name: "Sarah Johnson",
            position: "CEO",
            company: "TechFlow Solutions",
            content: "The Frame Theory completely transformed our brand identity. Their strategic approach and creative excellence resulted in a 300% increase in brand recognition and a significant boost in customer engagement.",
            rating: 5,
            project: "Complete Brand Redesign",
            image: "/api/placeholder/100/100"
        },
        {
            id: 2,
            name: "Michael Chen",
            position: "Marketing Director",
            company: "EcoLife Products",
            content: "Working with The Frame Theory was an absolute game-changer. Their website redesign not only looks stunning but also increased our conversion rate by 150%. The team's attention to detail is unmatched.",
            rating: 5,
            project: "Website Redesign & Development",
            image: "/api/placeholder/100/100"
        },

    ];

    const services = [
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
        <div className="bg-frame-black text-frame-white">

            {/* Hero Section */}
            {/* Process Overview */}
            {/* <section className="section-padding bg-frame-white/5 border-y border-frame-gray/10">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              OUR <span className="text-frame-yellow">PROCESS</span>
            </h2>
            <p className="text-lg text-frame-gray max-w-3xl mx-auto">
              Every project follows our proven 3-step methodology to ensure exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-frame-yellow text-frame-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">DISCOVERY</h3>
              <p className="text-frame-gray">
                We dive deep into understanding your brand, goals, and target audience to create a strategic foundation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-frame-yellow text-frame-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">CREATION</h3>
              <p className="text-frame-gray">
                Our creative team brings your vision to life with strategic design and compelling content creation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-frame-yellow text-frame-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">DELIVERY</h3>
              <p className="text-frame-gray">
                We deliver polished results on time and provide ongoing support to ensure your success.
              </p>
            </div>
          </div>
        </div>
      </section> */}
            <section className="section-padding bg-frame-white/5 border-y border-frame-gray/10">
                <div className="container-max">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                            ALL <span className="text-frame-yellow">TESTIMONIALS</span>
                        </h2>
                        <p className="text-lg text-frame-gray">
                            Hear from all our satisfied clients across various industries and projects.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={testimonial.id}
                                className="bg-frame-black border border-frame-gray/20 p-6 hover:border-frame-yellow/50 transition-all duration-300 group"
                            >
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="w-36 h-36 bg-frame-gray/20 rounded-full flex items-center justify-center">
                                        <div className="w-24 h-24 bg-frame-yellow/20 rounded-full">
                                            <Image
                                                src="/images/logo.png"
                                                alt="Logo"
                                                width={400}
                                                height={500}
                                                priority
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-semibold text-frame-white group-hover:text-frame-yellow transition-colors duration-300">
                                            {testimonial.name}
                                        </div>
                                        <div className="text-frame-gray text-sm">
                                            {testimonial.position}
                                        </div>
                                    </div>
                                </div>

                                <blockquote className="text-frame-gray text-sm leading-relaxed mb-4 italic">
                                    "{testimonial.content.length > 150 ? testimonial.content.substring(0, 150) + '...' : testimonial.content}"
                                </blockquote>

                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-1">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} size={14} className="text-frame-yellow fill-current" />
                                        ))}
                                    </div>
                                    <div className="text-xs text-frame-yellow">
                                        {testimonial.company}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding">
                <div className="container-max text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                        READY TO GET <span className="text-frame-yellow">STARTED?</span>
                    </h2>
                    <p className="text-lg text-frame-gray mb-8 max-w-2xl mx-auto">
                        Let's discuss your project and create a custom solution that drives real results for your business.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/contact"
                            className="btn-primary"
                            onClick={() => console.log('Contact Us button clicked')}
                        >
                            CONTACT US TODAY
                        </a>
                        <a
                            href="/work"
                            className="btn-secondary"
                            onClick={() => console.log('View Portfolio button clicked')}
                        >
                            VIEW OUR PORTFOLIO
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}