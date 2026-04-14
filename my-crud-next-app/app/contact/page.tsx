export default function Contact() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white px-6 py-16">

            {/* Heading */}
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Contact Us
                </h1>
                <p className="text-gray-400">
                    Have a question or want to work with us? Fill out the form below and we’ll get back to you.
                </p>
            </div>

            {/* Form Section */}
            <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-lg">
                <form className="grid gap-6">

                    {/* Name */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium" htmlFor="name">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            placeholder="Your Name"
                            className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                        />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="you@example.com"
                            className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                        />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium" htmlFor="message">
                            Message
                        </label>
                        <textarea
                            id="message"
                            rows="5"
                            placeholder="Your message..."
                            className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-500 transition text-white font-semibold px-6 py-3 rounded-lg w-full md:w-auto"
                    >
                        Send Message
                    </button>

                </form>
            </div>

            {/* Contact Info */}
            <div className="max-w-4xl mx-auto mt-12 grid md:grid-cols-3 gap-8 text-center">
                <div>
                    <h3 className="text-xl font-semibold mb-2">📞 Phone</h3>
                    <p className="text-gray-400">+1 234 567 890</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2">✉️ Email</h3>
                    <p className="text-gray-400">contact@example.com</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2">📍 Address</h3>
                    <p className="text-gray-400">123 Main Street, City, Country</p>
                </div>
            </div>

        </div>
    );
}