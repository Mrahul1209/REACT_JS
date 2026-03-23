export default function About() {
    return (
        <>
            <section className="py-16 bg-gray-100">
                <div className="max-w-7xl mx-auto px-6">

                    <header className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                            About Us
                        </h1>
                        <p className="text-gray-600 mt-4">
                            Learn more about who we are and what we do.
                        </p>
                    </header>

                    <div className="grid md:grid-cols-2 gap-10 items-center">

                        {/* Part 1 */}
                        <div>
                            <figure>
                                <img
                                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvczXnjh--6I_pipOtFOSyzVFyBjyI4MxuKQ&s"
                                    alt="About Image"
                                    className="w-full h-auto rounded-lg shadow-lg"
                                />
                            </figure>
                        </div>

                        {/* Part 2 */}
                        <div>
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                                Our Story
                            </h2>
                            <p className="text-gray-600 mb-4">
                                We are passionate about creating amazing experiences for our
                                customers. Our mission is to provide high quality services and
                                unforgettable journeys.
                            </p>
                            <p className="text-gray-600">
                                With years of experience, we continue to grow and improve while
                                focusing on customer satisfaction.
                            </p>
                        </div>

                    </div>

                </div>
            </section>
        </>
    );
}