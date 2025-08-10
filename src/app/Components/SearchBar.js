"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CiLocationOn } from "react-icons/ci";
import { FiSearch } from "react-icons/fi";
import {
  FaComments,
  FaShoppingCart,
  FaNotesMedical,
  FaFlask,
  FaBookOpen,
  FaBriefcase,
} from "react-icons/fa";
import Footer from "./Footer";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/Doctors?search=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white text-black px-4 md:px-8 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center">
          <img
            className="h-6"
            src="https://www.peakxv.com/wp-content/uploads/sites/2/2022/03/logo_practo.png"
            alt="Practo Logo"
          />
        </div>

        <nav className="hidden lg:flex items-center space-x-10">
          <a href="#" className="font-semibold relative text-blue-900">
            Find Doctors
            <span className="absolute left-0 -bottom-1 w-full h-1 bg-blue-500 rounded-sm"></span>
          </a>
          <a href="#" className="font-semibold hover:text-blue-800">Video Consult</a>
          <a href="#" className="font-semibold hover:text-blue-800">Surgeries</a>

          <div className="flex items-center space-x-4 ml-8">
            <a href="#" className="flex items-center space-x-1 font-semibold">
              <span className="bg-indigo-900 text-white text-xs px-1.5 py-0.5 rounded-md">NEW</span>
              <span>For Corporates</span>
              <span>▾</span>
            </a>
            <a href="#" className="flex items-center space-x-1 font-semibold">
              <span>For Providers</span>
              <span>▾</span>
            </a>
            <a href="#" className="flex items-center space-x-1 font-semibold">
              <span>Security & help</span>
              <span>▾</span>
            </a>
          </div>
        </nav>

        <div className="ml-4">
          <Button variant="outline" className="text-sm">Login / Signup</Button>
        </div>
      </header>


      <section
        className="w-full h-[750px] bg-cover bg-center relative"
        style={{ backgroundImage: "url('/download.png')" }}
      >
        <div className="absolute inset-0 flex justify-center px-4 sm:px-8">
          <div className="text-center pt-20 md:pt-28 max-w-3xl w-full">
            <h1 className="text-3xl md:text-5xl font-semibold mb-4 text-white">Your home for health</h1>
            <h2 className="text-xl md:text-2xl text-gray-100 font-semibold mb-4">Find and Book</h2>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row bg-white shadow-lg rounded overflow-hidden">
              <div className="flex items-center px-4 border-b sm:border-b-0 sm:border-r border-gray-300 w-full sm:w-1/3">
                <CiLocationOn className="text-gray-500 mr-2 text-xl" />
                <input
                  className="w-full h-14 text-black outline-none font-semibold"
                  placeholder="Bangalore"
                  readOnly
                />
              </div>
              <div className="flex items-center px-4 w-full sm:w-2/3">
                <FiSearch className="text-gray-500 mr-2 text-xl" />
                <input
                  className="w-full h-14 text-black outline-none font-semibold"
                  placeholder="Search doctors, clinics, hospitals, etc."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch();
                  }}
                />
              </div>
            </div>

            {/* Popular Search */}
            <div className="flex flex-wrap gap-4 sm:gap-8 justify-center mt-6 text-gray-200 text-sm sm:text-md">
              {[
                "Popular Search:",
                "Dermatologist",
                "Pediatrician",
                "Gynecologist/Obstetrician",
                "Others",
              ].map((specialty) => (
                <span
                  key={specialty}
                  className="hover:underline cursor-pointer"
                >
                  {specialty}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
