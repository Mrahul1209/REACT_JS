export default function Navbar() {
    return (
        <>
            <section className="navbar py-4 bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4">
                    <div className="navbar-content flex justify-between items-center w-full">


                        <div className="flex items-center">
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8dPYinBPWyVWk1ElRE2Irp_PrYT2tP7rXyw&sg"
                                alt="Travel Logo"
                                className="w-32 h-auto object-contain"
                            />
                        </div>


                        <ul className="flex justify-around items-center p-0 mb-0 space-x-2">
                            <li>
                                <a href="#" className="px-4 py-2 text-gray-700 font-semibold hover:text-blue-600 transition-colors duration-300 relative group">
                                    Home
                                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="px-4 py-2 text-gray-700 font-semibold hover:text-blue-600 transition-colors duration-300 relative group">
                                    About
                                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="px-4 py-2 text-gray-700 font-semibold hover:text-blue-600 transition-colors duration-300 relative group">
                                    OurTours
                                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="px-4 py-2 text-gray-700 font-semibold hover:text-blue-600 transition-colors duration-300 relative group">
                                    Services
                                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="px-4 py-2 text-gray-700 font-semibold hover:text-blue-600 transition-colors duration-300 relative group">
                                    Contact
                                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                                </a>
                            </li>
                        </ul>

                        {/* Buttons */}
                        <div className="space-x-3">
                            <button className="px-6 mx-2 py-2 text-blue-600 font-semibold border-2 border-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                                Login
                            </button>
                            <button className="px-6 py-2 mx-2 text-white font-semibold bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                                Sign Up
                            </button>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}