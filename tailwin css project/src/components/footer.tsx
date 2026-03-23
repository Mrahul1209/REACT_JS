export default function Footer() {
    return (
        <>
            <footer className="bg-gray-900 text-gray-200 py-16">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-10">


                    <div>
                        <h3 className="text-2xl font-bold text-white mb-4">TravelCo</h3>
                        <p className="text-gray-400">
                            Explore the world with us! We provide unforgettable travel experiences and adventures for every traveler.
                        </p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">🌐</a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">📸</a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">🐦</a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">👍</a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-blue-500 transition-colors duration-300">Home</a></li>
                            <li><a href="#" className="hover:text-blue-500 transition-colors duration-300">About Us</a></li>
                            <li><a href="#" className="hover:text-blue-500 transition-colors duration-300">Tours</a></li>
                            <li><a href="#" className="hover:text-blue-500 transition-colors duration-300">Services</a></li>
                            <li><a href="#" className="hover:text-blue-500 transition-colors duration-300">Contact</a></li>
                        </ul>
                    </div>


                    <div>
                        <h4 className="text-xl font-semibold text-white mb-4">Services</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-blue-500 transition-colors duration-300">Tour Packages</a></li>
                            <li><a href="#" className="hover:text-blue-500 transition-colors duration-300">Hotel Booking</a></li>
                            <li><a href="#" className="hover:text-blue-500 transition-colors duration-300">Flight Booking</a></li>
                            <li><a href="#" className="hover:text-blue-500 transition-colors duration-300">Travel Guides</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xl font-semibold text-white mb-4">Contact Us</h4>
                        <p className="text-gray-400 mb-2">📍 123 Travel Street, Wanderlust City, Country</p>
                        <p className="text-gray-400 mb-2">✉️ info@travelagency.com</p>
                        <p className="text-gray-400 mb-2">📞 +123 456 7890</p>
                        <div className="mt-4">
                            <a href="#" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300">Get in Touch</a>
                        </div>
                    </div>

                </div>


                <div className="mt-16 border-t border-gray-800 pt-6 text-center text-gray-500">
                    &copy; 2026 TravelCo. All rights reserved.
                </div>
            </footer>
        </>
    );
}