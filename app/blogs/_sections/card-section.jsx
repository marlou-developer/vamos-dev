import FadeInSection from "@/app/_sections/fade-in-section";
import { ArrowRight, Calendar, ChevronRight, Clock } from "lucide-react";
import React from "react";

export default function CardSection() {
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
    <>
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
                  {/* Image Header */}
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

                  {/* Card Content */}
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
                    <p className="text-gray-600 mb-6 flex-grow">
                      {post.excerpt}
                    </p>

                    {/* Read More Link */}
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
    </>
  );
}
