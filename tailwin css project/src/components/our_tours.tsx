export default function Ourtours() {
    return (
        <>
            <section className="py-16 bg-gray-100">
                <div className="max-w-7xl mx-auto px-6">

                    <header className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-800">Our Tours</h2>
                        <p className="text-gray-500 mt-3">
                            Choose your favorite destination and start your journey with us.
                        </p>
                    </header>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                        <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                            <figure>
                                <img
                                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2UHyuqJcHr_oZfHsGfJOXrUbeTQYzJdibCg&s"
                                    alt="Mountain Adventure"
                                    className="w-full h-56 object-cover"
                                />
                            </figure>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-800">
                                    Mountain Adventure
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Explore beautiful mountains and breathtaking views.
                                </p>
                                <div className="flex items-center justify-between mt-4">
                                    <span className="text-lg font-bold text-indigo-600">$299</span>
                                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </article>

                        <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                            <figure>
                                <img
                                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGTjNnorFaW-12EQZwrEskZ5mq5HBcVKJcjQ&s"
                                    alt="Beach Paradise"
                                    className="w-full h-56 object-cover"
                                />
                            </figure>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-800">
                                    Beach Paradise
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Relax on sunny beaches with crystal clear water.
                                </p>
                                <div className="flex items-center justify-between mt-4">
                                    <span className="text-lg font-bold text-indigo-600">$199</span>
                                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </article>

                        <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                            <figure>
                                <img
                                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0NdQTA3v2kclkihZr_iF68z5AOgxrYxCH0A&s"
                                    alt="City Explorer"
                                    className="w-full h-56 object-cover"
                                />
                            </figure>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-800">
                                    City Explorer
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Discover famous landmarks and vibrant city life.
                                </p>
                                <div className="flex items-center justify-between mt-4">
                                    <span className="text-lg font-bold text-indigo-600">$249</span>
                                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </article>

                    </div>
                </div>
            </section>
        </>
    );
}