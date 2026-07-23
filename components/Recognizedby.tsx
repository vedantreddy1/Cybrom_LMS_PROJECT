'use client';

import Image from 'next/image';

const Recognizedby = () => {
    return (
      <>
        <section className="text-center  px-4 bg-slate-100">
          <h2 className="text-center justify-center text-amber-600 text-3xl font-bold font-['Montserrat'] tracking-wide">
            RECOGNIZED BY
          </h2>
          <p className="text-center mb-2 justify-center text-black text-2xl font-bold font-['Montserrat'] tracking-wide">
            Industry-Recognized Certification from IIT Guwahati
          </p>
        </section>

        <header
          className="relative w-full  min-h-[78vh]  bg-cover bg-center bg-no-repeat overflow-hidden"
          style={{ backgroundImage: "url('/images/cybrom_bg.svg')" }}
        >
          <div className="relative z-10 px-6 lg:px-16 flex flex-col lg:flex-row items-start lg:items-center text-center lg:text-left h-full py-24">
            {/* Text & Features */}
            <section className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start gap-6">
              {/* Title */}

              {/* Logos */}
              <figure className="flex flex-wrap items-center gap-3 mt-2">
                <Image
                  src="/images/image1.svg"
                  alt="Logo 3"
                  width={56}
                  height={56}
                />
                <figcaption className="text-white text-xl font-semibold text-center">
                  E&ICT
                  <br />
                  IIT GUWAHATI
                </figcaption>
              </figure>
              <h2 className="text-center justify-center text-amber-500 text-5xl font-bold font-['Montserrat'] tracking-wide">
                IIT Guwahati
              </h2>
              {/* Features */}
              <section className="text-white text-base font-semibold leading-relaxed text-center lg:text-left space-y-1">
                At Cybrom Technology, we provide a variety of courses tailored
                to equip you with the skills needed to succeed in the tech
                industry. Our programs are designed to meet modern job.
              </section>

              {/* CTA */}
              <button className="bg-amber-500 text-black text-xl font-semibold px-5 py-2 rounded-lg shadow-lg">
                Enroll now
              </button>
            </section>

            {/* Certificate Image Section (Now visible on all screens) */}
            <aside className="w-full lg:w-1/2 flex justify-center items-start mt-10 lg:mt-0">
              <div className="relative w-full max-w-lg bg-amber-500 rounded-lg shadow-lg flex justify-center items-center">
                <Image
                  src="/images/certificates.svg"
                  alt="Preview"
                  width={400}
                  height={300}
                  className="rounded-md object-contain w-full"
                />
                <Image
                  src="/images/sign.svg"
                  alt="Badge"
                  width={144}
                  height={144}
                  sizes="144px"
                  className="absolute -top-10 -left-10 rounded-full p-2 z-10"
                />
              </div>
            </aside>
          </div>
        </header>

        {/* Highlights Section */}
        <section className="relative z-10 mt-6 lg:mt-0 flex justify-center w-full">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:-mt-28 ">
            {/* Empty placeholder card for desktop */}
            <div className="hidden lg:block w-full rounded-2xl"></div>

            {[
              {
                img: "/images/image9.svg",
                title: "Prestigious Certification",
                desc: "Receive a certificate that’s recognized and respected in the industry.",
                bg: "bg-amber-500",
              },
              {
                img: "/images/image8.svg",
                title: "IIT-Curated Curriculum",
                desc: "Learn from an IIT-designed course for maximum industry relevance.",
                bg: "bg-sky-300",
              },
              {
                img: "/images/image7.svg",
                title: "IIT Campus Experience",
                desc: "Get a feel of an IIT environment with an on-campus learning experience.",
                bg: "bg-sky-800",
              },
              {
                img: "/images/image10.svg",
                title: "Inspirational Guest Lectures",
                desc: "Learn from industry leaders and IIT professors in exclusive sessions.",
                bg: "bg-orange-600",
              },
            ].map((item, idx) => (
              <article
                key={idx}
                className={`${item.bg} rounded-2xl shadow-lg p-6 text-white w-full text-center`}
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  width={48}
                  height={70}
                  sizes="(max-width:768px) 100vw, 500px"
                  className="mx-auto mb-3"
                />
                <h2 className="text-xl font-bold">{item.title}</h2>
                <p className="mt-2 text-sm">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Partner Logos */}
        <section className=" z-10 mt-12 px-4">
          <h2 className="text-center text-3xl font-bold my-6">
            Other Recognition
          </h2>

          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {["iit.svg", "iso.svg", "image5.svg", "image6.svg"].map(
              (logo, i) => (
                <figure key={i} className="flex justify-center items-center">
                  <Image
                    src={`/images/${logo}`}
                    alt={`Partner logo ${i + 1}`}
                    width={176}
                    height={80}
                    sizes="176px"
                    className="w-28 sm:w-32 md:w-40 lg:w-44 h-auto"
                  />
                </figure>
              ),
            )}
          </div>
        </section>
      </>
    );
};

export default Recognizedby;
