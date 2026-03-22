import FadeInSection from "@/app/_sections/fade-in-section";
import { Code, MonitorSmartphone, Rocket } from "lucide-react";
import React from "react";

export default function CardSection() {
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
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We don't just write code; we solve business problems through
              technology and AI.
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
}
