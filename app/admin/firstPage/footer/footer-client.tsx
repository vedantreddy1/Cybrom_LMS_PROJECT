"use client";

import Image from "next/image";
import Link from "next/link";
import { IProgram } from "@/models/Program";
import { IFooter } from "@/models/footer";

export default function FooterClient({
  programs,
  footer,
}: {
  programs: IProgram[];
  footer: IFooter | null;
}) {
  if (!footer) {
    return (
      <div className="text-center text-gray-400 py-6">
        Failed to load footer.
      </div>
    );
  }

  return (
    <footer className="relative overflow-hidden bg-[#081224] text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,.18),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <section className="py-20 text-center border-b border-white/10">
          <p className="uppercase tracking-[0.35em] text-sm text-orange-400 font-semibold">
            Start Your Journey
          </p>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold">
            Ready to Build Your
            <span className="text-orange-500"> Tech Career?</span>
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-300 leading-8">
            Learn from industry experts, build real-world projects and receive
            dedicated placement assistance.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <Link
              href="#"
              onClick={() => {
                document.getElementById("footer-categories")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="rounded-full bg-orange-500 px-8 py-4 font-semibold hover:bg-orange-600 transition"
            >
              Explore Courses
            </Link>

            <Link
              href="/contacts"
              className="rounded-full border border-white/20 px-8 py-4 hover:bg-white hover:text-black transition"
            >
              Contact Us
            </Link>
          </div>
        </section>
        {/* <div className="max-w-full mx-auto space-y-12"> */}
        <div className="space-y-20">
          {/* LEFT SECTION */}
          {/* <div className="md:w-1/3 space-y-6 mx-auto md:mx-0"> */}
          {/* <section className="grid lg:grid-cols-4 gap-12 py-20 items-start"> */}
          {/* <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-20"> */}
          <section className="grid lg:grid-cols-[480px_minmax(600px,1fr)] gap-20 py-20 items-center">
            {/* Company Logo */}
            {/* <div className="space-y-6"> */}
            <div className="max-w-sm space-y-6">
              {footer.companyLogo?.logo && (
                // <Image
                //   src={footer.companyLogo.logo}
                //   alt={footer.companyName}
                //   width={170}
                //   height={70}
                //   loading="lazy"
                //   className="rounded-lg"
                // />
                <Image
                  src={footer.companyLogo.logo}
                  alt={footer.companyName}
                  width={220}
                  height={90}
                  className="drop-shadow-xl"
                />
              )}
              <div
                className="inline-flex items-center rounded-full
bg-orange-500/15
text-orange-300
px-4
py-2
text-sm
font-medium"
              >
                🚀 Trusted by 15,000+ Students
              </div>

              <p className="text-gray-300 leading-8 text-lg">
                {footer.companyDescription}
              </p>
              <div
                className="w-24 h-[2px]
bg-gradient-to-r
from-orange-500
to-transparent"
              />
              <div className="flex gap-4">
                {footer.socialIcons?.map((icon, index) => {
                  const valid =
                    icon.iconUrl &&
                    (icon.iconUrl.startsWith("/") ||
                      icon.iconUrl.startsWith("http"));

                  if (!valid) return null;

                  return (
                    <Link
                      key={index}
                      href={icon.url || "#"}
                      target="_blank"
                      className="h-10 w-10 rounded-full bg-white/10 hover:bg-orange-500 transition flex items-center justify-center"
                    >
                      <img
                        src={icon.iconUrl}
                        className="h-12
w-12
rounded-xl
bg-white/5

hover:bg-orange-500

hover:-translate-y-1

transition"
                        alt=""
                        width={18}
                        height={18}
                      />
                    </Link>
                  );
                })}
              </div>
              <div
                className="
rounded-2xl
border
border-white/10
bg-white/[0.04]
p-6
space-y-5
"
              >
                {/* <div className="space-y-3 text-gray-400 text-sm"> */}
                <p className="flex items-start gap-4">
                  📞 {footer.contactInfo?.phone}
                </p>

                <p className="flex items-start gap-4">
                  ✉ {footer.contactInfo?.email}
                </p>

                <p className="flex items-start gap-4">
                  📍 {footer.contactInfo?.address}
                </p>
              </div>
              <div
                className="
rounded-2xl
border
border-white/10
bg-white/[0.03]
px-5
py-4
text-center
"
              >
                ⭐⭐⭐⭐⭐ <br/>
                Rated by Thousands of Students
              </div>
            </div>
            <div className="space-y-10">
              <div>
                <p className="uppercase tracking-[0.3em] text-orange-400 text-sm font-semibold">
                  WHY CHOOSE CYBROM
                </p>

                <h2 className="mt-3 text-4xl font-bold">
                  Build Your Future With
                  <span className="text-orange-500"> Confidence.</span>
                </h2>

                <p className="mt-4 text-gray-400 max-w-2xl leading-8">
                  We help students become industry-ready through practical
                  learning, real-world projects, expert mentorship and placement
                  support.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-orange-500/15 flex items-center justify-center">
                    🚀
                  </div>
                  <span>Live Project Training</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-orange-500/15 flex items-center justify-center">
                    🎯
                  </div>
                  <span>Placement Assistance</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-orange-500/15 flex items-center justify-center">
                    👨‍🏫
                  </div>
                  <span>Industry Mentors</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-orange-500/15 flex items-center justify-center">
                    📜
                  </div>
                  <span>Globally Recognized Certifications</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-orange-500/15 flex items-center justify-center">
                    💼
                  </div>
                  <span>Resume Building</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-orange-500/15 flex items-center justify-center">
                    🎤
                  </div>
                  <span>Mock Interviews</span>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { value: "120+", label: "Courses" },
                  { value: "15K+", label: "Students" },
                  { value: "95%", label: "Placement Support" },
                  { value: "50+", label: "Expert Mentors" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center"
                  >
                    <div className="text-3xl font-bold text-orange-500">
                      {item.value}
                    </div>

                    <div className="mt-2 text-sm text-gray-400">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PROGRAMS (MULTI-COLUMN LIKE OLD UI) */}
          {/* <div className="w-full pt-10 border-t border-gray-700"> */}
          <div className="border-t border-white/10 pt-14">
            {/* <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold">
                Browse Our <span className="text-orange-500">Courses</span>
              </h2>

              <p className="mt-3 text-gray-400">
                Explore every course offered by Cybrom.
              </p>
            </div> */}

            <div
              id="footer-categories"
              className="
      grid
      grid-cols-1
      md:grid-cols-2
      xl:grid-cols-3
      gap-8
"
            >
              {programs.map((program) => (
                // <div key={program.slug} className="space-y-3">
                // <div
                //   key={program.slug}
                //   className="space-y-5 border-l border-white/10 pl-5"
                // >
                <div
                  key={program.slug}
                  className="
    group
    relative
    h-72
    rounded-3xl
    overflow-hidden
    border border-white/10
    bg-white/[0.03]
    transition-all
    duration-300
    hover:-translate-y-2
    hover:border-orange-500
    hover:shadow-[0_20px_60px_rgba(249,115,22,.15)]
  "
                >
                  <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-300" />
                  <div className="p-7 flex flex-col h-[calc(100%-4px)]">
                    {/* <p className="font-bold"> */}
                    {/* <p className="text-xl font-bold text-white">
                    {program.title}
                  </p> */}
                    {/* <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold">{program.title}</h3>

                    <span
                      className="
        text-orange-400
        text-2xl
        transition-transform
        group-hover:translate-x-1
    "
                    >
                      →
                    </span>
                  </div> */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-3xl mb-3">
                          {program.slug === "fullstack-web" && "🖥️"}
                          {program.slug === "cyber-security" && "🛡️"}
                          {program.slug === "ai-ml" && "🤖"}
                          {program.slug === "digital-marketing" && "📈"}
                          {program.slug === "data-programs" && "📊"}
                          {program.slug === "more" && "✨"}
                        </div>

                        <h3 className="text-2xl font-bold">{program.title}</h3>

                        <p className="mt-1 text-sm text-gray-400">
                          {program.subprograms.length} Learning Tracks
                        </p>
                      </div>

                      <span className="text-orange-400 text-2xl group-hover:translate-x-1 transition">
                        →
                      </span>
                    </div>

                    {/* <p className="mt-2 text-sm text-gray-400">
                    {program.subprograms.length} Courses
                  </p> */}
                    {/* <ul className="space-y-2"> */}
                    {/* <ul className="space-y-3 text-gray-300"> */}
                    <ul className="space-y-4 mt-8 flex-1">
                      {program.subprograms.slice(0, 3).map((sub) => (
                        <li key={sub.slug} className="flex items-center gap-3">
                          <span className="text-orange-400 text-xs">●</span>

                          <Link
                            href={`/${program.slug}/${sub.slug}`}
                            className="text-gray-300 hover:text-orange-400 transition"
                          >
                            {sub.title}
                          </Link>
                          {/* <Link
                          href={`/${program.slug}/${sub.slug}`}
                          //   className="hover:text-orange-300 font-semibold"

                          className="font-medium hover:text-orange-400 transition"
                        >
                          {sub.title}
                        </Link> */}

                          {/* Types */}
                          {/* {sub.types?.length > 0 && (
                          <ul className="space-y-1 ml-2 mt-1">
                            {sub.types.map((t, i) => (
                              <li key={i}>
                                <Link
                                  href={`/${program.slug}/${sub.slug}/${t.urlslug}`}
                                  //   className="hover:text-orange-200 text-sm"
                                  className="text-sm text-gray-400 hover:text-orange-400 transition"
                                >
                                  {t.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )} */}
                        </li>
                      ))}
                      {program.subprograms.length > 3 && (
                        <Link
                          href={`/${program.slug}`}
                          className="
        inline-flex
        items-center
        mt-5
        font-semibold
        text-orange-400
        hover:text-orange-300
        transition
    "
                        >
                          <div className="mt-auto pt-8">
                            <Link
                              href={`/${program.slug}`}
                              className="
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-orange-500/40
            px-5
            py-2
            text-sm
            font-semibold
            text-orange-400
            hover:bg-orange-500
            hover:text-white
            transition
        "
                            >
                              Explore
                              <span>→</span>
                            </Link>
                          </div>
                          <span className="ml-2 transition-transform group-hover:translate-x-1">
                            →
                          </span>
                        </Link>
                      )}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM */}
          {/* <div className="flex flex-col items-center text-gray-400 text-sm"> */}
          <div className="border-t border-white/10 pt-8 flex flex-col lg:flex-row justify-between items-center gap-5 text-sm text-gray-400 text-center">
            {/* <div className="flex gap-4">
                {footer.policies?.map((p, index) => (
                  <Link
                    key={index}
                    href={p.url}
                    className="hover:text-orange-400"
                  >
                    {p.label}
                  </Link>
                ))}
              </div>

              <p className="mt-2">
                © {new Date().getFullYear()} {footer.companyName}. All Rights
                Reserved.
              </p> */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              {footer.policies?.map((p, index) => (
                <Link
                  key={index}
                  href={p.url}
                  className="hover:text-orange-400 transition"
                >
                  {p.label}
                </Link>
              ))}
            </div>

            <p>
              © {new Date().getFullYear()} {footer.companyName}. All Rights
              Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
