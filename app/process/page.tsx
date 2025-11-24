"use client";

import { Search, Lightbulb, Rocket, CheckCircle, Clock, Users } from 'lucide-react';

export default function Process() {
  console.log('Process page loaded');

  const steps = [
    {
      number: "01",
      icon: Search,
      title: "DISCOVERY",
      subtitle: "Understanding Your Vision",
      description: "We start every project by diving deep into your brand, goals, and target audience. This comprehensive discovery phase ensures we're aligned on objectives and sets the foundation for success.",
      duration: "1-2 weeks",
      deliverables: [
        "Brand questionnaire and strategy session",
        "Competitive analysis and market research",
        "Target audience personas and insights",
        "Project timeline and milestone planning",
        "Creative brief and project roadmap"
      ]
    },
    {
      number: "02",
      icon: Lightbulb,
      title: "CREATION",
      subtitle: "Bringing Ideas to Life",
      description: "Our creative team transforms insights into compelling visual solutions. Through iterative design and strategic thinking, we craft materials that resonate with your audience and achieve your objectives.",
      duration: "3-6 weeks",
      deliverables: [
        "Initial concept development and exploration",
        "Design iterations and client feedback sessions",
        "Refined creative solutions and presentations",
        "Asset creation and content development",
        "Quality assurance and testing phases"
      ]
    },
    {
      number: "03",
      icon: Rocket,
      title: "DELIVERY",
      subtitle: "Launch and Beyond",
      description: "We deliver polished, ready-to-use assets along with comprehensive guidelines and ongoing support. Our relationship doesn't end at delivery—we're here to ensure your continued success.",
      duration: "1-2 weeks",
      deliverables: [
        "Final asset delivery and file organization",
        "Brand guidelines and usage documentation",
        "Launch strategy and rollout planning",
        "Team training and knowledge transfer",
        "Ongoing support and maintenance options"
      ]
    }
  ];

  const benefits = [
    {
      icon: CheckCircle,
      title: "Proven Results",
      description: "Our systematic approach has delivered successful outcomes for 150+ projects across diverse industries."
    },
    {
      icon: Clock,
      title: "Efficient Timeline",
      description: "Structured phases ensure projects stay on track and deliver results within agreed timeframes."
    },
    {
      icon: Users,
      title: "Collaborative Partnership",
      description: "Regular check-ins and feedback sessions keep you involved throughout the entire process."
    }
  ];

  return (
    <div className="bg-frame-black text-frame-white">

      <section className="section-padding border-b border-frame-gray/10">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              OUR <span className="text-frame-yellow">PROCESS</span>
            </h1>
            <p className="text-xl text-frame-gray leading-relaxed">
              Every successful project follows our proven 3-step methodology designed to deliver 
              exceptional results while keeping you involved every step of the way.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="space-y-24">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-6xl font-black text-frame-yellow/20">
                      {step.number}
                    </span>
                    <step.icon size={48} className="text-frame-yellow" />
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                    {step.title}
                  </h2>
                  
                  <h3 className="text-xl text-frame-yellow mb-6">
                    {step.subtitle}
                  </h3>
                  
                  <p className="text-frame-gray leading-relaxed mb-8">
                    {step.description}
                  </p>
                  
                  <div className="bg-frame-white/5 border border-frame-gray/20 p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-semibold text-frame-white">Deliverables</h4>
                      <span className="text-sm text-frame-yellow bg-frame-yellow/10 px-3 py-1">
                        {step.duration}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {step.deliverables.map((deliverable, deliverableIndex) => (
                        <li key={deliverableIndex} className="flex items-start space-x-3">
                          <CheckCircle size={16} className="text-frame-yellow flex-shrink-0 mt-1" />
                          <span className="text-frame-gray text-sm">{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <div className="aspect-square bg-gradient-to-br from-frame-yellow/20 to-frame-gray/10 border border-frame-yellow/30 flex items-center justify-center">
                    <step.icon size={120} className="text-frame-yellow/60" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-frame-white/5 border-y border-frame-gray/10">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              WHY OUR <span className="text-frame-yellow">PROCESS WORKS</span>
            </h2>
            <p className="text-lg text-frame-gray max-w-3xl mx-auto">
              Our structured approach eliminates guesswork and ensures every project delivers measurable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="text-center p-8 bg-frame-black border border-frame-gray/20 hover:border-frame-yellow/50 transition-all duration-300 group"
              >
                <div className="mb-6 flex justify-center">
                  <benefit.icon 
                    size={48} 
                    className="text-frame-yellow group-hover:scale-110 transition-transform duration-300" 
                  />
                </div>
                <h3 className="text-xl font-semibold mb-4 group-hover:text-frame-yellow transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="text-frame-gray leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              PROJECT <span className="text-frame-yellow">TIMELINE</span>
            </h2>
            <p className="text-lg text-frame-gray">
              Most projects are completed within 4-8 weeks, depending on scope and complexity.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-frame-yellow text-frame-black rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  1-2
                </div>
                <h3 className="text-lg font-semibold mb-2">Weeks</h3>
                <p className="text-frame-gray">Discovery & Strategy</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-frame-yellow text-frame-black rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  3-6
                </div>
                <h3 className="text-lg font-semibold mb-2">Weeks</h3>
                <p className="text-frame-gray">Design & Development</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-frame-yellow text-frame-black rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  1-2
                </div>
                <h3 className="text-lg font-semibold mb-2">Weeks</h3>
                <p className="text-frame-gray">Delivery & Launch</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-frame-yellow/10 border-t border-frame-yellow/30">
        <div className="container-max text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            READY TO <span className="text-frame-yellow">START?</span>
          </h2>
          <p className="text-lg text-frame-gray mb-8 max-w-2xl mx-auto">
            Let's discuss your project and see how our proven process can help you achieve your goals.
          </p>
          <a 
            href="/contact"
            className="btn-primary inline-block"
            onClick={() => console.log('Begin Your Project button clicked')}
          >
            BEGIN YOUR PROJECT
          </a>
        </div>
      </section>
    </div>
  );
}