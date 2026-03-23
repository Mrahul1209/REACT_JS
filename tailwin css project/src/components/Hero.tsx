export default function Hero() {
    return (
        <>
            <section className="banner py-16 bg-gradient-to-br from-blue-50 via-white to-green-50">
                <div className="container mx-auto px-4">
                    <div className="banner-content flex flex-col lg:flex-row items-center gap-12">

                        {/* Left Content - Text Section */}
                        <div className="flex-1 space-y-6">
                            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                                <span className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                                    Explore
                                </span>
                                <br />
                                <span className="text-gray-800">The World With Us</span>
                            </h1>

                            <p className="text-lg text-gray-600 max-w-lg">
                                Discover amazing destinations, unforgettable adventures, and
                                unique travel experiences. Let us help you plan your perfect journey.
                            </p>

                            <div className="flex gap-4 pt-4">
                                <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-green-500 text-white font-semibold rounded-full hover:from-blue-700 hover:to-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                                    Explore Tours
                                </button>

                                <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-full hover:border-blue-600 hover:text-blue-600 transition-all duration-300 transform hover:scale-105">
                                    View Destinations
                                </button>
                            </div>

                            {/* Travel Stats */}
                            <div className="flex gap-8 pt-8">
                                <div>
                                    <h3 className="text-3xl font-bold text-gray-800">120+</h3>
                                    <p className="text-gray-600">Destinations</p>
                                </div>

                                <div>
                                    <h3 className="text-3xl font-bold text-gray-800">5K+</h3>
                                    <p className="text-gray-600">Happy Travelers</p>
                                </div>

                                <div>
                                    <h3 className="text-3xl font-bold text-gray-800">10+</h3>
                                    <p className="text-gray-600">Years Experience</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Content - Image Section */}
                        <div className="flex-1 relative">

                            {/* Decorative Background */}
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-200 to-green-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>

                            {/* Travel Image */}
                            <div className="relative z-10">
                                <img
                                    src="https://static.wixstatic.com/media/88aac0_d2063ead188849999c1f9f3dd7ed1288~mv2.jpeg/v1/fill/w_635,h_750,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/88aac0_d2063ead188849999c1f9f3dd7ed1288~mv2.jpeg"
                                    alt="Travel Destination"
                                    className="w-[500px] h-[500px] object-cover rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                                />

                                {/* Floating Travel Card */}
                                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                                        ✈
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">Top Rated Tours</p>
                                        <p className="font-semibold text-gray-800">100+ Packages</p>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}