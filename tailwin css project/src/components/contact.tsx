export default function Contact() {
    return (
        <>
            <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-4">

                    {/* Header */}
                    <header className="text-center mb-16">
                        <h2 className="text-5xl font-extrabold text-gray-800 mb-4">Contact Us</h2>
                        <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
                            Reach out for inquiries, support, or to plan your next adventure with us.
                        </p>
                    </header>

                    <div className="grid lg:grid-cols-2 gap-12">

                        {/* Contact Info Card */}
                        <div className="bg-white rounded-3xl shadow-lg p-10 space-y-6 hover:shadow-2xl transition-shadow duration-300">
                            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Office</h3>
                            <p className="text-gray-600 flex items-center gap-2">
                                <span className="font-semibold">📍</span> 123 Travel Street, Wanderlust City, Country
                            </p>
                            <p className="text-gray-600 flex items-center gap-2">
                                <span className="font-semibold">✉️</span> info@travelagency.com
                            </p>
                            <p className="text-gray-600 flex items-center gap-2">
                                <span className="font-semibold">📞</span> +123 456 7890
                            </p>
                            <div className="flex gap-4 mt-6">
                                <a href="#" className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-colors duration-300">
                                    Email Us
                                </a>
                                <a href="#" className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-300">
                                    Get Directions
                                </a>
                            </div>
                        </div>

                        {/* Contact Form Card */}
                        <div className="bg-white rounded-3xl shadow-lg p-10 hover:shadow-2xl transition-shadow duration-300">
                            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Send Us a Message</h3>
                            <form className="space-y-5">
                                <div>
                                    <label htmlFor="name" className="block text-gray-700 mb-2">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Your Name"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-gray-700 mb-2">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Your Email"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        placeholder="Your Message"
                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 h-36 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                                    ></textarea>
                                </div>
                                <div>
                                    <button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 shadow-lg transition-all duration-300 transform hover:scale-105"
                                    >
                                        Send Message
                                    </button>
                                </div>
                            </form>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}