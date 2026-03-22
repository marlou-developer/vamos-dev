import FadeInSection from "@/app/_sections/fade-in-section";
import { Target } from "lucide-react";
import React from "react";

export default function DetailsSection() {
  return (
    <>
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
                  rather than complicate, Vamos Dev is a collective of
                  designers, developers, and digital strategists.
                </p>
                <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                  We don't just build software; we build long-term partnerships.
                  By combining cutting-edge React technologies with
                  human-centric design, we help ambitious brands scale faster
                  and smarter in a digital-first world.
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
    </>
  );
}
