import FadeInSection from '@/app/_sections/fade-in-section'
import { ChevronRight, ExternalLink } from 'lucide-react'
import React from 'react'

export default function CardSection() {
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
  )
}
