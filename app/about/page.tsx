"use client";

import { Users, Target, Award, Lightbulb } from 'lucide-react';

export default function About() {
  console.log('About page loaded');

  const values = [
    {
      icon: Target,
      title: "Precision",
      description: "Every pixel, every frame, every word is carefully crafted to deliver maximum impact."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We push creative boundaries to deliver fresh, cutting-edge solutions for our clients."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We believe the best results come from working closely with our clients as true partners."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We set high standards and consistently deliver work that exceeds expectations."
    }
  ];

  return (
    <div className="bg-white text-gray-600">

      {/* Hero Section */}
      <section className="section-padding border-b border-gray-200">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-6">
              ABOUT <span className="text-frame-yellow">THE FRAME THEORY</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We're a passionate creative studio that believes in the power of strategic design
              and compelling storytelling to transform brands and drive meaningful connections.
            </p>
          </div>
        </div>
      </section>

      {/* OUR STORY - Wrapped in Shadow Div */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Shadow Box */}
            <div className="bg-white border border-gray-200 p-10 rounded-xl shadow-md">
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-8">
                OUR <span className="text-frame-yellow">STORY</span>
              </h2>

              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  The Frame Theory was born from five years of hands-on experience in branding, storytelling, and design,
                  shaped by real projects, real challenges, and real results.
                </p>
                <p>
                  After years of working independently with businesses, creators, and brands,
                  we saw a clear gap: brands today need more than just design —
                  they need bold thinking, clean execution, and storytelling that connects.
                </p>
                <p>
                  That’s why The Frame Theory evolved from a solo journey to an official creative studio
                  blending strategic design, captivating content, and bold brand building under one roof.
                </p>
                <p>
                  Today, we partner with ambitious businesses across industries to craft brands, build digital experiences,
                  and create stories that leave a lasting impact.
                </p>
              </div>
            </div>

           <div className="bg-gray-100 border border-gray-300 p-8 lg:p-12 rounded-xl shadow-md">
  <h3 className="text-2xl font-bold text-frame-yellow mb-6">Our Philosophy</h3>

  <blockquote className="text-lg text-gray-700 italic leading-relaxed">
    "Great design isn't just about making things look beautiful — it's about creating
    meaningful connections between brands and their audiences. Every frame matters,
    every detail counts, and every story deserves to be told with precision and passion."
  </blockquote>

  <cite className="block mt-6 text-gray-500">— The Frame Theory Team</cite>
</div>

          </div>
        </div>
      </section>

      {/* OUR VALUES - Wrapped In Shadow Box */}
      <section className="section-padding bg-gray-100">
        <div className="container-max">

          {/* Shadow Wrapper */}
          <div className="bg-white border border-gray-200 p-10 rounded-xl shadow-md">

            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">
                OUR <span className="text-frame-yellow">VALUES</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                These core principles guide every project we take on and every relationship we build.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="text-center group p-6 border border-transparent hover:border-frame-yellow/40 hover:shadow-sm transition-all duration-300 rounded-lg"
                >
                  <div className="mb-6 flex justify-center">
                    <value.icon
                      size={48}
                      className="text-frame-yellow group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-black mb-4 group-hover:text-frame-yellow transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Numbers Section */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">
              THE <span className="text-frame-yellow">NUMBERS</span>
            </h2>
            <p className="text-lg text-gray-600">
              Our track record speaks for itself.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-frame-yellow mb-2">50+</div>
              <div className="text-gray-600">Successful Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-frame-yellow mb-2">10+</div>
              <div className="text-gray-600">Satisfied Clients</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding">
        <div className="container-max">

          {/* Shadow Modal Box */}
          <div className="bg-white p-10 md:p-14 py-24 shadow-lg border border-gray-200 
     flex flex-col justify-center items-center text-center">


            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-6">
              READY TO <span className="text-frame-yellow">WORK TOGETHER?</span>
            </h2>

            <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
              Let's discuss how we can help bring your brand vision to life with strategic design
              and compelling storytelling.
            </p>

            {/* Updated button */}
            <a
              href="/contact"
              className="px-8 py-3 text-white font-semibold border border-frame-yellow bg-frame-yellow 
                   hover:bg-white hover:text-frame-yellow transition-all duration-300 shadow-md"
              onClick={() => console.log('Start Your Project button clicked')}
            >
              START YOUR PROJECT
            </a>

          </div>

        </div>
      </section>


    </div>
  );
}
