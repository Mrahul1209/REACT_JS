export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Build Modern Websites <br /> with Style 🚀
          </h1>
          <p className="text-gray-400 mb-6">
            Create fast, responsive and beautiful web experiences using modern tools and technologies.
          </p>

          <div className="flex gap-4">
            <button className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition">
              Get Started
            </button>
            <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            alt="coding"
            className="rounded-2xl shadow-lg w-full max-w-md hover:scale-105 transition duration-300"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-8">

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-3">⚡ Fast</h3>
          <p className="text-gray-400">
            Optimized performance for blazing fast load times.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-3">🎨 Modern UI</h3>
          <p className="text-gray-400">
            Clean and modern designs that users love.
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-3">📱 Responsive</h3>
          <p className="text-gray-400">
            Works perfectly on all devices and screen sizes.
          </p>
        </div>

      </div>

    </div>
  );
}