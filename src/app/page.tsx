"use client";
import React from "react";
import Image from "next/image";

const HomePage = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 text-center">
      <h1 className="text-5xl font-extrabold text-sky-600 mb-6 tracking-tight">
        Explore the World with Us ✈️
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
        From stunning beaches to snowy mountains,  
        find your next dream destination with Travel Explorer.  
        Adventure starts here!
      </p>

      
      <div className="relative w-50 h-50 mx-auto rounded-3xl overflow-hidden shadow-2xl border border-sky-300">
        <img
          src="destination.jpg"
          alt="Travel Adventure"
          
          className="object-cover"
          
        />
      </div>

      
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        <button className="bg-sky-600 text-white px-8 py-3 rounded-full font-bold hover:bg-sky-700 transition">
          Discover Destinations
        </button>
        <button className="border border-sky-600 px-8 py-3 rounded-full text-sky-600 hover:bg-sky-600 hover:text-white transition">
          Book Now
        </button>
      </div>
    </section>
  );
};

export default HomePage;
