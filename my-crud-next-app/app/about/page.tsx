export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white px-6 py-16">

      {/* Heading */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About Us
        </h1>
        <p className="text-gray-400 text-lg">
          We create modern, clean and user-friendly web experiences.
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Who We Are
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            We are a passionate team of developers focused on building
            beautiful and functional websites using modern technologies.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Our goal is to deliver high-quality digital products that
            provide real value to users and businesses.
          </p>
        </div>

        {/* Right Side Card */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
          <h3 className="text-xl font-semibold mb-3">
            Our Mission
          </h3>
          <p className="text-gray-400 mb-4">
            To simplify web development and create impactful digital experiences.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            Our Vision
          </h3>
          <p className="text-gray-400">
            To become a leading name in modern web solutions.
          </p>
        </div>

      </div>

      {/* Stats Section */}
      <div className="max-w-5xl mx-auto mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h2 className="text-2xl font-bold">50+</h2>
          <p className="text-gray-400 text-sm">Projects</p>
        </div>
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h2 className="text-2xl font-bold">20+</h2>
          <p className="text-gray-400 text-sm">Clients</p>
        </div>
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h2 className="text-2xl font-bold">3+</h2>
          <p className="text-gray-400 text-sm">Years Experience</p>
        </div>
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h2 className="text-2xl font-bold">100%</h2>
          <p className="text-gray-400 text-sm">Satisfaction</p>
        </div>
      </div>

    </div>
  );
}