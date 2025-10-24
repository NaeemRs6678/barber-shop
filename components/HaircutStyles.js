"use client";
import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function HaircutStyles() {
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [expandedStyle, setExpandedStyle] = useState(null);

  const haircutStyles = [
    {
      id: 1,
      name: "Low-Fade Haircut",
      category: "Fade",
      image: "/images/low-fade-haircut.jpg",
      shortDesc: "Gradual tapering from top to sides and back",
    },
    {
      id: 2,
      name: "Low Taper Fade",
      category: "Taper Fade",
      image: "/images/Low-Taper-Fade-Haircut.jpg",
      shortDesc: "Classic cut with subtle and elegant transitions",
    },
    {
      id: 3,
      name: "Low Skin Fade",
      category: "Skin Fade",
      image: "/imaages/https://images.unsplash.com/photo-1571598046903-e979169dd330?w=300&h=300&fit=crop",
      shortDesc: "Modern haircut with heavy contrast",
    },
    {
      id: 4,
      name: "Medium Low Fade",
      category: "Mid Fade",
      image: "https://images.unsplash.com/photo-1605497788044-d734a1e67202?w=300&h=300&fit=crop",
      shortDesc: "Balance between low and mid-fade haircuts",
    },
    {
      id: 5,
      name: "Low Bald Fade",
      category: "Bald Fade",
      image: "https://images.unsplash.com/photo-1578904352550-2323817bd885?w=300&h=300&fit=crop",
      shortDesc: "Blends hair into skin for clean finish",
    },
    {
      id: 6,
      name: "Fluffy Fade Haircut",
      category: "Fluffy",
      image: "https://images.unsplash.com/photo-1599351433872-92c6664caf00?w=300&h=300&fit=crop",
      shortDesc: "Modern style with gradual length difference",
    },
    {
      id: 7,
      name: "Mexican Fade Haircut",
      category: "Trendy",
      image: "https://images.unsplash.com/photo-1535241749838-299277b6305d?w=300&h=300&fit=crop",
      shortDesc: "Trendy style with textured top and defined lines",
    },
    {
      id: 8,
      name: "Messy Fade Cut",
      category: "Messy",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c006b872?w=300&h=300&fit=crop",
      shortDesc: "Relaxed and tousled appearance",
    },
    {
      id: 9,
      name: "Fluffy Messy Fade Cut",
      category: "Messy Fluffy",
      image: "https://images.unsplash.com/photo-1519167758481-dc8997617b33?w=300&h=300&fit=crop",
      shortDesc: "Voluminous textured look that appears undone",
    },
    {
      id: 10,
      name: "Messy Fade Cut Taper",
      category: "Taper",
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=300&fit=crop",
      shortDesc: "Modified version with gradual fade on sides",
    },
    {
      id: 11,
      name: "Long Messy Fade Cut",
      category: "Long",
      image: "https://images.unsplash.com/photo-1578904352550-2323817bd885?w=300&h=300&fit=crop",
      shortDesc: "Extended messy cut with more length",
    },
    {
      id: 12,
      name: "Curly Fluffy Fade",
      category: "Curly",
      image: "https://images.unsplash.com/photo-1585747860715-cd4628902d4a?w=300&h=300&fit=crop",
      shortDesc: "Combines curls with fluffy voluminous appearance",
    },
  ];

  const categories = ["All", ...new Set(haircutStyles.map(s => s.category))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredStyles = activeCategory === "All" 
    ? haircutStyles 
    : haircutStyles.filter(s => s.category === activeCategory);

  return (
    <section className="py-20 px-4 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Haircut Styles</h2>
        <p className="text-gray-400 text-center mb-12">Explore our extensive collection of popular haircut styles</p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full transition ${
                activeCategory === cat
                  ? "bg-orange-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Styles Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredStyles.map((style) => (
            <div
              key={style.id}
              onClick={() => setExpandedStyle(style.id)}
              className="bg-gray-900 rounded-lg border border-orange-600/30 hover:border-orange-600 transition overflow-hidden cursor-pointer group"
            >
              {/* Style Image Area */}
              <div className="w-full h-40 bg-gradient-to-br from-orange-600/20 to-orange-800/20 flex items-center justify-center group-hover:from-orange-600/40 group-hover:to-orange-800/40 transition overflow-hidden">
                <img 
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.setAttribute('style', 'display: block');
                  }}
                />
                <span className="text-6xl hidden">✂️</span>
              </div>

              {/* Style Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold mb-1">{style.name}</h3>
                <p className="text-orange-500 text-xs font-semibold mb-2">{style.category}</p>
                <p className="text-gray-400 text-sm">{style.shortDesc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Expanded Detail Modal */}
        {expandedStyle !== null && (
          <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
            <button
              onClick={() => setExpandedStyle(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-orange-500 transition"
            >
              <X size={32} />
            </button>

            <div className="w-full max-w-2xl bg-gray-900 rounded-lg border border-orange-600/30 overflow-hidden">
              {/* Navigation Arrows */}
              <div className="flex items-center justify-between px-4 py-2 bg-black">
                <button
                  onClick={() => {
                    const currentIndex = filteredStyles.findIndex(s => s.id === expandedStyle);
                    const newIndex = currentIndex === 0 ? filteredStyles.length - 1 : currentIndex - 1;
                    setExpandedStyle(filteredStyles[newIndex].id);
                  }}
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  <ChevronLeft size={24} />
                </button>
                <span className="text-gray-400 text-sm">
                  {filteredStyles.findIndex(s => s.id === expandedStyle) + 1} / {filteredStyles.length}
                </span>
                <button
                  onClick={() => {
                    const currentIndex = filteredStyles.findIndex(s => s.id === expandedStyle);
                    const newIndex = currentIndex === filteredStyles.length - 1 ? 0 : currentIndex + 1;
                    setExpandedStyle(filteredStyles[newIndex].id);
                  }}
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="p-8">
                {haircutStyles.find(s => s.id === expandedStyle) && (
                  <>
                    <div className="w-full max-h-64 rounded-lg overflow-hidden mb-6">
                      <img 
                        src={haircutStyles.find(s => s.id === expandedStyle)?.image}
                        alt={haircutStyles.find(s => s.id === expandedStyle)?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h2 className="text-3xl font-bold mb-2 text-center">
                      {haircutStyles.find(s => s.id === expandedStyle)?.name}
                    </h2>
                    <p className="text-orange-500 text-center font-semibold mb-4">
                      {haircutStyles.find(s => s.id === expandedStyle)?.category}
                    </p>

                    <p className="text-gray-300 text-lg leading-relaxed text-center">
                      {haircutStyles.find(s => s.id === expandedStyle)?.fullDesc}
                    </p>

                    <button className="w-full mt-8 bg-orange-600 hover:bg-orange-700 py-3 rounded-lg font-bold transition">
                      Book This Style
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}