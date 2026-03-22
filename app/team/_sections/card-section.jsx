import FadeInSection from "@/app/_sections/fade-in-section";
import { Github, Linkedin } from "lucide-react";
import React from "react";

export default function CardSection() {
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
    <>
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
    </>
  );
}
