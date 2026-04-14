export default function Services() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white px-6 py-16">

            {/* Heading */}
            <div className="text-center max-w-3xl mx-auto mb-14">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Our Services
                </h1>
                <p className="text-gray-400">
                    We provide high-quality solutions to help you build modern and powerful digital products.
                </p>
            </div>

            {/* Services Grid */}
            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

                {/* Card 1 */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                    <h3 className="text-xl font-semibold mb-3">💻 Web Development</h3>
                    <p className="text-gray-400">
                        Build fast, responsive and scalable websites using modern technologies.
                    </p>
                </div>

                {/* Card 2 */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                    <h3 className="text-xl font-semibold mb-3">🎨 UI/UX Design</h3>
                    <p className="text-gray-400">
                        Create clean and user-friendly interfaces that enhance user experience.
                    </p>
                </div>

                {/* Card 3 */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                    <h3 className="text-xl font-semibold mb-3">⚡ Performance Optimization</h3>
                    <p className="text-gray-400">
                        Improve speed and performance for better user engagement and SEO.
                    </p>
                </div>

                {/* Card 4 */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                    <h3 className="text-xl font-semibold mb-3">📱 Responsive Design</h3>
                    <p className="text-gray-400">
                        Ensure your website works perfectly on all devices and screen sizes.
                    </p>
                </div>

                {/* Card 5 */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                    <h3 className="text-xl font-semibold mb-3">🔒 Security</h3>
                    <p className="text-gray-400">
                        Protect your applications with modern security practices and tools.
                    </p>
                </div>

                {/* Card 6 */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                    <h3 className="text-xl font-semibold mb-3">🚀 Deployment</h3>
                    <p className="text-gray-400">
                        Deploy and maintain your applications smoothly with best practices.
                    </p>
                </div>

            </div>

        </div>
    );
}