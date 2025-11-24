"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Contact() {
  console.log('Contact page loaded');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    console.log('Form submission started:', data);
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          timestamp: new Date().toISOString(),
          source: "Frame Theory Website",
        }),
      });


      if (response.ok) {
        setSubmitStatus('success');
        reset();
        console.log('Form submitted successfully');
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "We are here",
      content: "Bengaluru, Karnataka",
      link: "https://maps.google.com",
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "theframetheoryofficial@gmail.com",
      link: "mailto:theframetheoryofficial@gmail.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+91 8861817682",
      link: "tel:+918861817682",
    },
  ];

  const services = [
    "Videography & Production",
    "Video Editing",
    "Website Design & Development",
    "Brand Identity Design",
    // "Rebranding & Strategy",
    // "Social Media Management",
  ];

  return (
    <div className="bg-frame-white text-frame-black">
      <section className="border-b border-frame-gray/10 pt-20">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              GET IN <span className="text-frame-yellow">TOUCH</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Ready to bring your vision to life? Let's discuss your project and
              create something extraordinary together.
            </p>
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <div className="bg-frame-white/5 border border-frame-gray/20 p-8 lg:p-12">
                <h2 className="text-3xl font-bold mb-8">
                  START YOUR <span className="text-frame-yellow">PROJECT</span>
                </h2>

                {submitStatus === 'success' && (
                  <div className="bg-green-500/10 border border-green-500/30 p-4 rounded mb-8 flex items-center space-x-3">
                    <CheckCircle className="text-green-500" size={20} />
                    <span className="text-green-500">Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.</span>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-500/10 border border-red-500/30 p-4 rounded mb-8 flex items-center space-x-3">
                    <AlertCircle className="text-red-500" size={20} />
                    <span className="text-red-500">Sorry, there was an error sending your message. Please try again or contact us directly.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      {...register('name')}
                      type="text"
                      id="name"
                      className="w-full bg-frame-white border border-frame-gray/30 px-4 py-3 text-frame-black placeholder-frame-gray focus:border-frame-yellow focus:outline-none transition-colors duration-300"
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      id="email"
                      className="w-full bg-frame-white border border-frame-gray/30 px-4 py-3 text-frame-black placeholder-frame-gray focus:border-frame-yellow focus:outline-none transition-colors duration-300"
                      placeholder="Enter your email address"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      id="phone"
                      className="w-full bg-frame-white border border-frame-gray/30 px-4 py-3 text-frame-black placeholder-frame-gray focus:border-frame-yellow focus:outline-none transition-colors duration-300"
                      placeholder="Enter your phone number"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Project Details *
                    </label>
                    <textarea
                      {...register('message')}
                      id="message"
                      rows={6}
                      className="w-full bg-frame-white border border-frame-gray/30 px-4 py-3 text-frame-black placeholder-frame-gray focus:border-frame-yellow focus:outline-none transition-colors duration-300 resize-vertical"
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full btn-primary flex items-center justify-center space-x-2 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-frame-black border-t-transparent rounded-full animate-spin" />
                        <span>SENDING...</span>
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>SEND MESSAGE</span>
                      </>
                    )}
                  </button>
                </form>

                <p className="text-gray-600 text-sm mt-6">
                  * Required fields. We typically respond within 24 hours.
                </p>
              </div>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">
                  CONTACT <span className="text-frame-yellow">INFO</span>
                </h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <info.icon size={24} className="text-frame-yellow flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold mb-1">{info.title}</h4>
                        <a
                          href={info.link}
                          className="text-gray-600 hover:text-frame-yellow transition-colors duration-300 text-sm whitespace-pre-line"
                          onClick={() => console.log(`Contact info clicked: ${info.title}`)}
                        >
                          {info.content}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-frame-white/5 border border-frame-gray/20 p-6">
                <h3 className="text-xl font-bold mb-4">
                  OUR <span className="text-frame-yellow">SERVICES</span>
                </h3>
                <ul className="space-y-2">
                  {services.map((service, index) => (
                    <li key={index} className="text-gray-600 text-sm flex items-center space-x-2">
                      <CheckCircle size={16} className="text-frame-yellow" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-frame-yellow/10 border border-frame-yellow/30 p-6">
                <h3 className="text-lg font-bold text-frame-yellow mb-2">Quick Response</h3>
                <p className="text-gray-600 text-sm">
                  We respond to all inquiries within 24 hours. For urgent projects,
                  call us directly at    +91 8861817682.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-frame-white/5 border-t border-frame-gray/10">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              FREQUENTLY ASKED <span className="text-frame-yellow">QUESTIONS</span>
            </h2>
            <p className="text-lg text-gray-600">
              Quick answers to common questions about our process and services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="font-semibold mb-2">How long does a typical project take?</h3>
              <p className="text-gray-600 text-sm">Most projects are completed within 4-8 weeks, depending on scope and complexity.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What's included in your pricing?</h3>
              <p className="text-gray-600 text-sm">All our packages include strategy, design, revisions, and final files with usage guidelines.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Do you work with small businesses?</h3>
              <p className="text-gray-600 text-sm">Absolutely! We work with businesses of all sizes, from startups to Fortune 500 companies.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Can you work within our budget?</h3>
              <p className="text-gray-600 text-sm">We offer flexible packages and can work with various budgets. Let's discuss your specific needs.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}