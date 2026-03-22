"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronRight,
  Code,
  MonitorSmartphone,
  Rocket,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
  Calendar,
  Clock,
  ArrowRight,
  Target, // <-- Added Target icon
} from "lucide-react";
import FadeInSection from "./_sections/fade-in-section";
// --- COMPONENTS ---

const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-slate-50 overflow-hidden relative">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <FadeInSection delay={100}>
            <div className="inline-flex items-center space-x-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full mb-8 shadow-sm">
              <Rocket className="w-4 h-4 animate-bounce text-orange-500" />
              <span className="text-sm font-semibold">
                Now accepting new clients for 2026
              </span>
            </div>
          </FadeInSection>

          <FadeInSection delay={300}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
              We Build{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-blue-700">
                Digital Experiences
              </span>{" "}
              That Drive Growth.
            </h1>
          </FadeInSection>

          <FadeInSection delay={500}>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Partner with top-tier developers to transform your ideas into
              scalable, high-performance web applications. Fast, interactive,
              and beautifully designed.
            </p>
          </FadeInSection>

          <FadeInSection delay={700}>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="w-full sm:w-auto px-8 py-4 bg-blue-700 text-white rounded-full font-bold text-lg hover:bg-blue-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex items-center justify-center">
                Start Your Project
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-full font-bold text-lg hover:border-green-600 hover:text-green-700 transition-colors duration-300">
                View Our Portfolio
              </button>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Custom Web Applications",
      description:
        "Scalable, blazing-fast React and Next.js applications tailored to your business logic.",
      icon: <Code className="w-8 h-8" />,
      colorClass: "bg-red-100 text-red-600",
      hoverBorder: "hover:border-red-200",
    },
    {
      title: "Responsive UI/UX Design",
      description:
        "Pixel-perfect, interactive designs that look and feel amazing on every device.",
      icon: <MonitorSmartphone className="w-8 h-8" />,
      colorClass: "bg-green-100 text-green-700",
      hoverBorder: "hover:border-green-200",
    },
    {
      title: "MVP Development",
      description:
        "Launch your startup idea quickly with a robust product built for future scaling.",
      icon: <Rocket className="w-8 h-8" />,
      colorClass: "bg-orange-100 text-orange-500",
      hoverBorder: "hover:border-orange-200",
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How We Add Value
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We don't just write code; we solve business problems through
              technology.
            </p>
          </div>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FadeInSection key={index} delay={index * 200}>
              <div
                className={`group p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl ${service.hoverBorder} transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full`}
              >
                <div
                  className={`w-16 h-16 ${service.colorClass} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                >
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "FinTech Dashboard",
      category: "Web App",
      tagColor: "text-sky-400",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "E-Commerce Platform",
      category: "Full-Stack",
      tagColor: "text-yellow-400",
      image:
        "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "HealthTech SaaS",
      category: "UI/UX & React",
      tagColor: "text-green-400",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section id="work" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Featured Work
              </h2>
              <p className="text-lg text-gray-600">
                Recent projects delivered for our clients.
              </p>
            </div>
            <button className="hidden md:flex items-center text-blue-700 font-semibold hover:text-blue-800 group">
              See all projects{" "}
              <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <FadeInSection key={index} delay={index * 200}>
              <div className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer">
                <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="object-cover w-full h-64 transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span
                    className={`${project.tagColor} font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300`}
                  >
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 flex items-center justify-between">
                    {project.title}
                    <ExternalLink className="w-6 h-6 text-white/70 hover:text-white" />
                  </h3>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const Team = () => {
  const teamMembers = [
    {
      name: "Alex Rivera",
      role: "Lead Engineer",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
      accentColor: "bg-blue-600",
      hoverColor: "hover:text-blue-600",
    },
    {
      name: "Samantha Lee",
      role: "UI/UX Designer",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
      accentColor: "bg-red-500",
      hoverColor: "hover:text-red-500",
    },
    {
      name: "David Chen",
      role: "Full-Stack Dev",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
      accentColor: "bg-green-500",
      hoverColor: "hover:text-green-500",
    },
    {
      name: "Maria Santos",
      role: "Project Manager",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
      accentColor: "bg-orange-500",
      hoverColor: "hover:text-orange-500",
    },
  ];

  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet the Experts
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate minds behind Vamos Dev's successful digital
              products.
            </p>
          </div>
        </FadeInSection>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <FadeInSection key={index} delay={index * 150}>
              <div className="group flex flex-col items-center text-center">
                <div className="relative w-48 h-48 mb-6 rounded-full overflow-hidden shadow-md group-hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2 border-4 border-transparent group-hover:border-gray-50">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gray-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                    <a
                      href="#"
                      className="p-2 bg-white/20 rounded-full hover:bg-white transition-colors text-white hover:text-gray-900"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href="#"
                      className="p-2 bg-white/20 rounded-full hover:bg-white transition-colors text-white hover:text-gray-900"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <h3
                  className={`text-xl font-bold text-gray-900 mb-1 transition-colors duration-300 ${member.hoverColor}`}
                >
                  {member.name}
                </h3>
                <div className="flex items-center space-x-2">
                  <span
                    className={`w-2 h-2 rounded-full ${member.accentColor}`}
                  ></span>
                  <p className="text-gray-500 font-medium">{member.role}</p>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const Blog = () => {
  const posts = [
    {
      title: "10 Next.js Performance Tips for Scale",
      category: "Engineering",
      date: "Mar 15, 2026",
      readTime: "5 min read",
      excerpt:
        "Learn how to optimize your React applications for maximum speed and seamless user experiences.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
      colorClass: "text-blue-700 bg-blue-100",
    },
    {
      title: "The Psychology of Color in UI Design",
      category: "Design",
      date: "Mar 10, 2026",
      readTime: "4 min read",
      excerpt:
        "Discover how top brands use color theory to drive conversions and build user trust.",
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
      colorClass: "text-red-600 bg-red-100",
    },
    {
      title: "Why We Build MVP's in 4 Weeks",
      category: "Business",
      date: "Feb 28, 2026",
      readTime: "7 min read",
      excerpt:
        "A deep dive into our agile workflow and why speed-to-market is crucial for early stage startups.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
      colorClass: "text-green-700 bg-green-100",
    },
  ];

  return (
    <section id="blog" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Latest Insights
              </h2>
              <p className="text-lg text-gray-600">
                Thoughts, tutorials, and updates from the Vamos Dev team.
              </p>
            </div>
            <button className="hidden md:flex items-center text-blue-700 font-semibold hover:text-blue-800 group">
              View all posts{" "}
              <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </FadeInSection>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <FadeInSection key={index} delay={index * 200}>
              <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full hover:-translate-y-2 cursor-pointer">
                <div className="overflow-hidden aspect-video relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${post.colorClass}`}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1.5" /> {post.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1.5" /> {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-6 flex-grow">{post.excerpt}</p>

                  <div className="flex items-center text-blue-700 font-semibold mt-auto group/link">
                    Read Article{" "}
                    <ArrowRight className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- NEW ABOUT COMPONENT ---
const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Column */}
          <div className="lg:w-1/2 relative">
            <FadeInSection direction="left">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                  alt="Team collaborating"
                  className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />

                {/* Floating Experience Badge */}
                <div className="absolute bottom-6 left-6 z-20 bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-xl flex items-center gap-4 hover:-translate-y-1 transition-transform">
                  <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold text-xl">
                    <Target className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-extrabold text-gray-900 text-xl">
                      10+ Years
                    </p>
                    <p className="text-sm text-gray-600 font-medium">
                      Delivering Excellence
                    </p>
                  </div>
                </div>
              </div>
            </FadeInSection>
          </div>

          {/* Text Content Column */}
          <div className="lg:w-1/2">
            <FadeInSection direction="right">
              <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full mb-6">
                <span className="text-sm font-bold uppercase tracking-wider">
                  Who We Are
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                Driven by innovation. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-sky-500">
                  Powered by passion.
                </span>
              </h2>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded on the simple principle that technology should empower
                rather than complicate, Vamos Dev is a collective of designers,
                developers, and digital strategists.
              </p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                We don't just build software; we build long-term partnerships.
                By combining cutting-edge React technologies with human-centric
                design, we help ambitious brands scale faster and smarter in a
                digital-first world.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-8 border-t border-gray-100 pt-8">
                <div className="border-l-4 border-yellow-400 pl-4">
                  <h4 className="text-4xl font-extrabold text-gray-900 mb-1">
                    150+
                  </h4>
                  <p className="text-gray-500 font-medium">
                    Projects Delivered
                  </p>
                </div>
                <div className="border-l-4 border-sky-400 pl-4">
                  <h4 className="text-4xl font-extrabold text-gray-900 mb-1">
                    99%
                  </h4>
                  <p className="text-gray-500 font-medium">
                    Client Satisfaction
                  </p>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 lg:p-16 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-green-600/20 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-sky-400/20 blur-2xl"></div>

            <FadeInSection direction="left">
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6">
                  Let's build something amazing together.
                </h2>
                <p className="text-blue-100 mb-10 text-lg">
                  Drop us a line to discuss your project. We usually respond
                  within 24 hours.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center group cursor-pointer">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mr-4 group-hover:bg-white/20 transition-colors">
                      <Mail className="w-5 h-5 text-yellow-400" />
                    </div>
                    <span className="text-lg">hello@vamosdev.com</span>
                  </div>
                  <div className="flex items-center group cursor-pointer">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mr-4 group-hover:bg-white/20 transition-colors">
                      <Phone className="w-5 h-5 text-green-400" />
                    </div>
                    <span className="text-lg">+1 (555) 123-4567</span>
                  </div>
                </div>
              </div>
            </FadeInSection>
          </div>

          <div className="lg:w-1/2 bg-white p-12 lg:p-16">
            <FadeInSection direction="right" delay={200}>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all shadow-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all shadow-sm"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Details
                  </label>
                  <textarea
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none shadow-sm"
                    placeholder="Tell us about your goals..."
                  ></textarea>
                </div>
                <button className="w-full bg-red-600 text-white font-bold py-4 rounded-lg hover:bg-red-700 shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center group">
                  Send Message
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </FadeInSection>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center mb-4 md:mb-0">
          <img
            src="/images/logo2.png"
            alt="Vamos Dev Logo"
            className="h-8 w-8 grayscale brightness-200"
          />
          <span className="ml-2 font-bold text-2xl text-white">Vamos Dev</span>
        </div>
        <div className="flex space-x-6">
          <Github className="w-6 h-6 hover:text-orange-400 cursor-pointer transition-colors" />
          <Twitter className="w-6 h-6 hover:text-sky-400 cursor-pointer transition-colors" />
          <Linkedin className="w-6 h-6 hover:text-blue-500 cursor-pointer transition-colors" />
        </div>
      </div>
      <div className="text-center mt-8 text-sm text-gray-500">
        © {new Date().getFullYear()} Vamos Dev Agency. All rights reserved.
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-yellow-200 selection:text-gray-900 overflow-x-hidden">
      <Hero />
      <Services />
      <Projects />
      <Team />
      <Blog />
      <About /> {/* <-- The new About component has been added here! */}
      <Contact />
      <Footer />
    </div>
  );
}
