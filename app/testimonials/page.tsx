"use client";

import { Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Paul Van Hek",
      position: "CEO",
      company: "Business experience India",
      content: "We were all extremely happy with the way you worked, the way you interacted with everyone, and of course the final outcome from the photographs to the amazing video trailers. Your professionalism and creative approach truly stood out. We would love to work again in the future.",
      rating: 5,
      project: "Videography, Storytelling and Content production",
      image: "/images/testimonial-profile/paul.jpg"
    },
    {
      id: 2,
      name: "Antonin Lelong",
      position: "Consultancy Services",
      company: "Ex-Capegimini",
      content: "Momeen is not only incredibly creative, but also a genuinely kind human being. We first started working together through a mutual friend, and since then I’ve realized something important: you can go to any creative agency for fancy equipment and flashy setups, but what truly sets someone apart is storytelling. And that’s exactly where Momeen and Frame Theory are goated. Their ability to craft meaningful, engaging stories is on another level, and that’s what makes them truly exceptional.",
      rating: 5,
      project: "Video Editing and Corporate Storyboard & Website Development",
      image: "/images/default-profile.svg"
    },
    {
      id: 3,
      name: "Sharan Chinivar",
      position: "Founder",
      company: "Xthrive",
      content: "I've known Momeen since my childhood days as we were classmates and grew up together in the same town. During the initial days of my career, I saw that he was creating content representing the local culture and heritage through his storytelling capabilities, and his content had an aspirational tone to it. I saw the possibility of turning that into a collaboration where we produced content telling the stories of the people I was coaching through my business XTHRIVE. We have been working professionally for the last one and a half years, and he has been constantly stepping up his game one day at a time. That is what keeps us going as we convey the stories of many through digital media, touching many lives in an authentic way. If you are planning to work with a creator who is ready to take ownership and be part of the creation end to end, then he is the person to go with.",
      rating: 5,
      project: "Video Production, Graphic Design and Social Media Campaigns",
      image: "/images/testimonial-profile/sharan.jpg"
    },
    {
      id: 4,
      name: "Prashanth Indrakanty",
      position: "Managing Director",
      company: "DS2 Turnkey Solutions",
      content: "Working with Momeen on our architectural project was a game-changer. He brought the unique idea of capturing each space in a documentary-style format, allowing every corner to speak its own story. What impressed us most was how he seamlessly connected these visual narratives to the core values and strengths of our business. His storytelling approach didn’t just showcase the architecture, it elevated it, turning spaces into experiences and design into meaning. Truly exceptional work.",
      rating: 5,
      project: "Video Production, Social Media Management & Documentary Storytelling",
      image: "/images/testimonial-profile/prashanth.jpg"
    },
    {
      id: 5,
      name: "Jayanth D V",
      position: "Co-Founder",
      company: "Vega Marcon",
      content: "Working with Momeen on our architectural project was genuinely transformative. He came in with proactive, well-thought-out ideas, including a documentary-style approach to capturing each space that we hadn’t even considered. The way he connected every visual moment to the key values and core strengths of our business was outstanding. His storytelling didn’t just document the architecture; it deepened its meaning. Momeen’s initiative, creativity, and clarity of vision truly set him apart.",
      rating: 5,
      project: "Home Tour Videos and Storytelling",
      image: "/images/testimonial-profile/jayanth.jpg"
    }
  ];

  const stats = [
    { number: "100%", label: "Client Satisfaction" },
    { number: "50+", label: "Successful Projects" },
    { number: "10+", label: "Happy Clients" },
    { number: "4", label: "Years Experience" }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-white text-black">

      {/* HERO */}
      <section className="section-padding">
        <div className="container-max">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-6">
              CLIENT <span className="text-frame-yellow">TESTIMONIALS</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Don’t just take our word for it — hear what our clients say.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN TESTIMONIAL SECTION (GREY BACKGROUND) */}
      <section className="pb-10">
        <div className="container-max">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white shadow-lg border border-gray-200 p-8 lg:p-12 rounded-xl relative">
              <Quote size={54} className="text-frame-yellow/30 absolute top-8 left-8" />

              <div className="relative z-10 text-center">
                <blockquote className="text-xl lg:text-xl leading-relaxed mb-8 italic text-gray-700">
                  "{testimonials[currentTestimonial].content}"
                </blockquote>

                <div className="flex items-center justify-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden border">
                    <img
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="text-left">
                    <div className="font-semibold text-black">
                      {testimonials[currentTestimonial].name}
                    </div>
                    <div className="text-gray-500 text-sm">
                      {testimonials[currentTestimonial].position}, {testimonials[currentTestimonial].company}
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex justify-center space-x-1 mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-frame-yellow fill-current" />
                  ))}
                </div>

                <div className="text-sm text-frame-yellow bg-frame-yellow/10 px-4 py-2 inline-block rounded">
                  Project: {testimonials[currentTestimonial].project}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8">
              <button
                onClick={prevTestimonial}
                className="flex items-center space-x-2 text-gray-600 hover:text-frame-yellow transition"
              >
                <ArrowLeft size={20} />
                <span>Previous</span>
              </button>

              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition ${index === currentTestimonial ? 'bg-frame-yellow' : 'bg-gray-400'
                      }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="flex items-center space-x-2 text-gray-600 hover:text-frame-yellow transition"
              >
                <span>Next</span>
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ALL TESTIMONIALS GRID (GREY BACKGROUND) */}
      <section className="section-padding bg-gray-100 border-y border-gray-200">
        <div className="container-max">
          <div className="bg-white border border-gray-200 shadow-lg rounded-2xl p-12">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                ALL <span className="text-frame-yellow">TESTIMONIALS</span>
              </h2>
              <p className="text-lg text-gray-600">
                Explore feedback from clients across all industries.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 transition-all"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-frame-yellow">
                      <img
                        src={testimonial.image}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div>
                      <div className="font-semibold text-black">
                        {testimonial.name}
                      </div>
                      <div className="text-gray-500 text-sm">{testimonial.position}</div>
                    </div>
                  </div>

                  <blockquote className="text-gray-600 text-sm leading-relaxed mb-4 italic">
                    "{testimonial.content.substring(0, 150)}..."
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
        </div>
      </section>

      {/* STATS */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              PROVEN <span className="text-frame-yellow">RESULTS</span>
            </h2>
            <p className="text-lg text-gray-600">
              Our track record speaks for itself.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-frame-yellow mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding ">
        <div className="container-max text-center">
          <div className="bg-white p-10 md:p-14 py-24 shadow-lg border border-gray-200 
     flex flex-col justify-center items-center text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              BECOME OUR <span className="text-frame-yellow">NEXT SUCCESS STORY</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join our growing list of clients who transformed their brand with us.
            </p>
            <a href="/contact" className="btn-primary inline-block">
              START YOUR JOURNEY
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
