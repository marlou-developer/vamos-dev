"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

export default function NavbarSection() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 shadow-sm transition-all border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center cursor-pointer group">
            <img
              src="/images/logo2.png"
              alt="Vamos Dev Logo"
              className="h-12 w-12 transform group-hover:scale-110 transition-transform"
            />
            <span className="ml-2 font-bold text-2xl text-gray-900 tracking-tight">
              Vamos Dev
            </span>
          </div>

          <div className="hidden md:flex space-x-8 items-center">
            {/* Added 'Blog' to the navigation array */}
            {["Home", "Services", "Works", "Team", "Blogs", "About"].map(
              (item) => (
                <Link
                  key={item}
                  // Use / instead of # to change the URL to /services
                  href={`${item == "Home" ? "/" : `/${item.toLowerCase()}`}`}
                  // This prop ensures Next.js pre-fetches the page for instant loading
                  prefetch={true}
                  className="text-gray-600 hover:text-red-500 font-medium transition-colors"
                >
                  {item}
                </Link>
              ),
            )}
            <button className="bg-red-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-red-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              Hire Us
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-blue-700 transition-colors"
            >
              {isOpen ? (
                <X className="h-7 w-7" />
              ) : (
                <Menu className="h-7 w-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {["Services", "Work", "Team", "Blog", "About"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-md"
              >
                {item}
              </a>
            ))}
            <button className="w-full text-left mt-4 bg-red-600 text-white px-3 py-2 rounded-md font-medium hover:bg-red-700 transition-colors">
              Hire Us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
