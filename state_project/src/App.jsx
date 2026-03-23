import React, { useState } from "react";

export default function App() {
  const destinations = [
    {
      name: "Paris",
      country: "France",
      info: "Visit the Eiffel Tower and enjoy romantic vibes.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToRC0c-jC0VQqKY3cyY594YU8v5_I1nDO6uQ&s"
    },
    {
      name: "New York",
      country: "USA",
      info: "Explore Times Square and modern city life.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb6HUtwdjGK7DR1RUjwMkqMYK5Aj39AuEAVQ&s"
    },
    {
      name: "Bangkok",
      country: "Thailand",
      info: "Famous for street food and vibrant nightlife.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5xL4zF5k4v9IghqNHCvCSHXgTgCBmfqP3bQ&s"
    },
    {
      name: "Hanoi",
      country: "Vietnam",
      info: "Rich history with beautiful old streets.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKGI5png_gsO7_3fX6Ypj1q2gWx9gv8CuVHg&s"
    },
    {
      name: "Colombo",
      country: "Sri Lanka",
      info: "Beaches, culture, and amazing seafood.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvMYy-56vDwl900GsAxinLSp1IS94b5Bwq8Q&s"
    },
    {
      name: "Kathmandu",
      country: "Nepal",
      info: "Gateway to the Himalayas and Mount Everest.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6siXGG_m0kBZLpNt678iVEqZn9Z8Y9jDznQ&s"
    }
  ];

  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextPlace = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIndex((index + 1) % destinations.length);
      setIsAnimating(false);
    }, 300);
  };

  const prevPlace = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIndex((index - 1 + destinations.length) % destinations.length);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#667eea] via-[#764ba2] to-[#f093fb] animate-gradient"></div>

      {/* Animated Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-20 animate-float"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 5}s`
            }}
          ></div>
        ))}
      </div>

      {/* Decorative Waves */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full opacity-20">
          <path fill="rgba(255,255,255,0.5)" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      {/* Main Card */}
      <div className={`relative transform transition-all duration-500 z-10 ${isAnimating ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}>

        {/* Glassmorphism Effect */}
        <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl w-96 overflow-hidden border border-white/20">

          {/* Image Container with Overlay */}
          <div className="relative group">
            <img
              src={destinations[index].image}
              alt={destinations[index].name}
              className="w-full h-56 object-cover transform group-hover:scale-110 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

            {/* Rating Badge */}
            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md rounded-full px-3 py-1 border border-white/30">
              <span className="text-yellow-400">⭐</span>
              <span className="text-white text-sm font-semibold ml-1">4.8</span>
            </div>

            {/* Location Badge */}
            <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md rounded-full px-4 py-1.5 border border-white/30">
              <div className="flex items-center gap-2">
                <span className="text-red-400">📍</span>
                <span className="text-white font-medium text-sm">{destinations[index].country}</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">

            {/* Title with Icon */}
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-2xl font-bold text-white drop-shadow-lg">
                {destinations[index].name}
              </h1>
              <span className="text-3xl drop-shadow-lg">🏛️</span>
            </div>

            {/* Description */}
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl mb-5 border border-white/30">
              <p className="text-white text-sm leading-relaxed font-medium">
                {destinations[index].info}
              </p>
            </div>

            {/* Quick Info Grid */}
            <div className="grid grid-cols-3 gap-2 mb-5">
              <div className="text-center p-2 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                <div className="text-yellow-400 text-lg">🌍</div>
                <div className="text-xs text-white">Best Time</div>
                <div className="text-xs font-semibold text-white">All Year</div>
              </div>
              <div className="text-center p-2 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                <div className="text-green-400 text-lg">💰</div>
                <div className="text-xs text-white">Budget</div>
                <div className="text-xs font-semibold text-white">$$-$$$</div>
              </div>
              <div className="text-center p-2 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30">
                <div className="text-blue-400 text-lg">⏱️</div>
                <div className="text-xs text-white">Duration</div>
                <div className="text-xs font-semibold text-white">3-5 Days</div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center gap-3">
              <button
                onClick={prevPlace}
                className="flex-1 bg-white/20 backdrop-blur-md text-white px-4 py-2.5 rounded-xl hover:bg-white/30 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group border border-white/30"
              >
                <span className="text-xl group-hover:-translate-x-1 transition">←</span>
                <span className="font-medium">Previous</span>
              </button>

              <div className="flex flex-col items-center bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg border border-white/30">
                <span className="text-xs text-white/80">Destination</span>
                <span className="text-lg font-bold text-white">
                  {index + 1} <span className="text-white/60 text-sm">/ {destinations.length}</span>
                </span>
              </div>

              <button
                onClick={nextPlace}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2.5 rounded-xl hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group"
              >
                <span className="font-medium">Next</span>
                <span className="text-xl group-hover:translate-x-1 transition">→</span>
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 pt-2">
              <div className="h-1 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-pink-400 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${((index + 1) / destinations.length) * 100}%` }}
                ></div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        @keyframes float {
          0% { transform: translateY(0px) translateX(0px); opacity: 0; }
          50% { transform: translateY(-100px) translateX(50px); opacity: 0.5; }
          100% { transform: translateY(-200px) translateX(100px); opacity: 0; }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 10s ease infinite;
        }
        
        .animate-blob {
          animation: blob 10s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </div>
  );
}