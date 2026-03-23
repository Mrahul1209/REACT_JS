export default function Services() {
    return (
        <>
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">

                    <header className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-800">Our Travel Services</h2>
                        <p className="text-gray-500 mt-2">We provide the best travel solutions for your perfect journey.</p>
                    </header>

                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

                        <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <figure className="h-48 w-full overflow-hidden">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVxsDQPTTlP3XMN_FZ4R8bgQCGSIxroki5mg&s" alt="Tour Packages" />
                            </figure>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-800">Tour Packages</h3>
                                <p className="text-gray-500 mt-2">Explore amazing destinations with our carefully designed tour packages.</p>
                            </div>
                        </article>

                        <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <figure className="h-48 w-full overflow-hidden">
                                <img className="h-full w-full object-cover" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdvkvGc5EQ8gcszKV-aqLd32A5LpA85oQ-TQ&s" alt="Hotel Booking" />
                            </figure>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-800">Hotel Booking</h3>
                                <p className="text-gray-500 mt-2">Book comfortable and luxury hotels for a relaxing stay during your trip.</p>
                            </div>
                        </article>

                        <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <figure className="h-48 w-full overflow-hidden">
                                <img className="h-full w-full object-cover" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKdZnkzBUSnU9n5Iw9zNQ5GLTZ3mUmsYNq9w&s" alt="Flight Booking" />
                            </figure>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-800">Flight Booking</h3>
                                <p className="text-gray-500 mt-2">Get the best flight deals and travel easily to your dream destinations.</p>
                            </div>
                        </article>

                        <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <figure className="h-48 w-full overflow-hidden">
                                <img className="h-full w-full object-cover" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-VFSNlisapXTbTK8eezzx4oLc-LIHRjzoCw&s" alt="Travel Guide" />
                            </figure>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-800">Travel Guide</h3>
                                <p className="text-gray-500 mt-2">Our experienced guides help you explore destinations with ease.</p>
                            </div>
                        </article>

                    </div>
                </div>
            </section>
        </>
    );
}