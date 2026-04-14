import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between px-10 py-5 bg-gradient-to-r from-indigo-900 via-gray-900 to-purple-900 text-white shadow-lg backdrop-blur-md border-b border-white/10">
            <h2 className="text-2xl font-bold tracking-wider cursor-pointer hover:text-gray-300 transition duration-300">
                LOGO
            </h2>

            <ul className="flex gap-8 text-sm font-medium">
                <li>
                    <Link
                        href="/"
                        className="relative px-2 py-1 hover:text-gray-300 transition duration-300 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                    >
                        HOME
                    </Link>
                </li>
                <li>
                    <Link
                        href="/about"
                        className="relative px-2 py-1 hover:text-gray-300 transition duration-300 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                    >
                        ABOUT
                    </Link>
                </li>
                <li>
                    <Link
                        href="/services"
                        className="relative px-2 py-1 hover:text-gray-300 transition duration-300 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                    >
                        SERVICES
                    </Link>
                </li>
                <li>
                    <Link
                        href="/contact"
                        className="relative px-2 py-1 hover:text-gray-300 transition duration-300 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                    >
                        CONTACT
                    </Link>
                </li>
            </ul>
        </nav>
    );
}