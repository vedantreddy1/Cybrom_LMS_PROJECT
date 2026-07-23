const ResponsiveAICamp = () => {
    return (
        <>
            {/* Background Section */}
            <div className="relative w-full lg:h-96 bg-cover bg-center bg-no-repeat overflow-hidden"
                style={{ backgroundImage: "url('/images/cybrom_bg.svg')" }}
            >
                {/* Main Content Section */}
                <div className=" relative z-10 px-6 lg:px-16 flex flex-col lg:flex-row items-start lg:items-center text-center lg:text-left h-full py-10">
                    
                    {/* Left Section (Text & Features) */}
                    <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start space-y-6">
                        
                        {/* Title Section */}
                        <div className="flex items-center justify-center lg:justify-start flex-wrap gap-2">
                            <span className="text-red-600 text-4xl font-normal font-['Anton_SC']">AI Camp</span>
                            <span className="text-white text-4xl font-normal font-['Anton_SC']"> is Powered by </span>
                            <span className="text-amber-500 text-4xl font-normal font-['Anton_SC']">Cybrom</span>
                        </div>

                        {/* Logos Section */}
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                            <img className="w-14 h-14" src="/images/logo.svg" alt="Logo 1" />
                            <img className="w-14 h-14" src="/images/image2.svg" alt="Logo 2" />
                            <img className="w-14 h-14" src="/images/image1.svg" alt="Logo 3" />
                            <div className="text-white text-xl font-semibold text-center">
                                E&ICT<br />IIT GUWAHATI
                            </div>
                        </div>

                        {/* Features Section */}
                        <div className="text-white text-base font-semibold leading-relaxed text-center lg:text-left">
                            <p>✅ Industry-focused courses for real-world skills</p>
                            <p>✅ Hands-on projects and interactive learning</p>
                            <p>✅ Expert mentorship and career guidance</p>
                            <p>✅ Certification upon course completion</p>
                        </div>

                        {/* Enroll Now Button */}
                        <div>
                            <button className="bg-amber-500 text-black text-xl font-semibold px-5 py-2 rounded-lg shadow-lg">
                                Enroll now
                            </button>
                        </div>
                    </div>

                    {/* Right Section (Video Box) */}
                    <div className="w-full lg:w-1/2 flex justify-center items-start mt-10 lg:mt-0">
                        <div className="relative w-full max-w-lg h-auto bg-black rounded-lg shadow-lg flex justify-center items-center p-6">
                            <span className="text-white text-xl h-48">Video / Image Placeholder</span>
                           
                            <img className="absolute -top-16 -left-16 w-36 h-36 rounded-full p-2 z-10" 
                                 src="/images/sign.svg" 
                                 alt="Badge" />
                        </div>
                    </div>
                </div>
            </div>

            <div className=" relative z-10  flex justify-end pr-10">
    <div className="grid grid-cols-2 md:grid-cols-2  -mt-24 lg:flex justify-end gap-4">
        
        {/* Card 1 */}
        <div className="bg-amber-500 rounded-2xl shadow-lg p-5 text-white w-full sm:w-64 md:w-48 text-center">
            <img src="/images/image9.svg" alt="Certification Logo" className="w-12 h-12 mx-auto mb-3" />
            <h3 className="text-xl font-bold">Prestigious Certification</h3>
            <p className="mt-2 text-sm">Receive a certificate that’s recognized and respected in the industry.</p>
        </div>

        {/* Card 2 */}
        <div className="bg-sky-300 rounded-2xl shadow-lg p-5 text-white w-full sm:w-64 md:w-48 text-center">
            <img src="/images/image8.svg" alt="Curriculum Logo" className="w-12 h-12 mx-auto mb-3" />
            <h3 className="text-xl font-bold">IIT-Curated Curriculum</h3>
            <p className="mt-2 text-sm">Learn from an IIT-designed course for maximum industry relevance.</p>
        </div>

        {/* Card 3 */}
        <div className="bg-sky-800 rounded-2xl shadow-lg p-5 text-white w-full sm:w-64 md:w-48 text-center">
            <img src="/images/image7.svg" alt="Campus Experience Logo" className="w-12 h-12 mx-auto mb-3" />
            <h3 className="text-xl font-bold">IIT Campus Experience</h3>
            <p className="mt-2 text-sm">Get a feel of an IIT environment with an on-campus learning experience.</p>
        </div>

        {/* Card 4 */}
        <div className="bg-orange-600 rounded-2xl shadow-lg p-5 text-white w-full sm:w-64 md:w-48 text-center">
            <img src="/images/image10.svg" alt="Guest Lectures Logo" className="w-12 h-12 mx-auto mb-3" />
            <h3 className="text-xl font-bold">Inspirational Guest Lectures</h3>
            <p className="mt-2 text-sm">Learn from industry leaders and IIT professors in exclusive sessions.</p>
        </div>

    </div>
</div>




            {/* Logos Section (Centered Horizontally) */}
            <div className="relative z-10 flex flex-wrap justify-center gap-36 mt-16">
                <img className="w-28 md:w-40 lg:w-44 h-auto" src="/images/image4.svg" alt="Logo 4" />
                <img className="w-28 md:w-40 lg:w-44 h-auto" src="/images/image5.svg" alt="Logo 5" />
                <img className="w-28 md:w-40 lg:w-44 h-auto" src="/images/image6.svg" alt="Logo 6" />
            </div>
        </>
    );
};

export default ResponsiveAICamp;
