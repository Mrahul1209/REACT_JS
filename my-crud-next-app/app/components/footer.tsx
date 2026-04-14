export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white border-t border-white/10 px-6 py-12">
            
            {/* Top Section */}
            <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 mb-12">

                {/* Logo & Description */}
                <div>
                    <h2 className="text-2xl font-bold mb-3">LOGO</h2>
                    <p className="text-gray-400 text-sm">
                        We build modern and responsive web experiences that your users will love.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li className="hover:text-white transition">
                            <a href="/">Home</a>
                        </li>
                        <li className="hover:text-white transition">
                            <a href="/about">About</a>
                        </li>
                        <li className="hover:text-white transition">
                            <a href="/services">Services</a>
                        </li>
                        <li className="hover:text-white transition">
                            <a href="/contact">Contact</a>
                        </li>
                    </ul>
                </div>

                {/* Services Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Services</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li className="hover:text-white transition">Web Development</li>
                        <li className="hover:text-white transition">UI/UX Design</li>
                        <li className="hover:text-white transition">SEO Optimization</li>
                        <li className="hover:text-white transition">Deployment</li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Contact</h3>
                    <p className="text-gray-400 text-sm mb-2">📞 +1 234 567 890</p>
                    <p className="text-gray-400 text-sm mb-2">✉️ contact@example.com</p>
                    <p className="text-gray-400 text-sm">📍 123 Main Street, City, Country</p>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="max-w-6xl mx-auto text-center text-gray-500 text-sm border-t border-white/10 pt-6">
                &copy; {new Date().getFullYear()} LOGO. All rights reserved.
            </div>
        </footer>
    );
}