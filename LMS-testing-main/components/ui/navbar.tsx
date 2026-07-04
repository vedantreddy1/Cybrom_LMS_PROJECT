"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchPrograms } from "@/app/admin/programs/components/actions";
import { Program, SubprogramType } from "@/types/program";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { StickyBanner } from "@/components/ui/sticky-banner";
import { ShinyButton } from "@/components/ui/shiny-button";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronRight, Loader2 } from "lucide-react";

export default function Navbar() {
  const router = useRouter();

  const [programs, setPrograms] = useState<Program[]>([]);
  const [hoveredProgram, setHoveredProgram] = useState<Program | null>(null);
  const [hoveredSubprogramType, setHoveredSubprogramType] =
    useState<SubprogramType | null>(null);
  const [isHoveringMenu, setIsHoveringMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobileProgram, setActiveMobileProgram] = useState<string | null>(
    null,
  );
  const [scrolled, setScrolled] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [activeProgram, setActiveProgram] = useState<Program | null>(null);

  // loading state: stores the route/path that's loading (string key)
  const [loadingPath, setLoadingPath] = useState<string | null>(null);

  // safety timeout id for clearing loading if navigation doesn't unmount
  const [clearTimeoutId, setClearTimeoutId] = useState<number | null>(null);

  // Fetch programs
  useEffect(() => {
    fetchPrograms().then(setPrograms).catch(console.error);
  }, []);

  // Handle scroll styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setBannerVisible(window.scrollY < 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hide mega menu after hover with slight delay to avoid
  useEffect(() => {
    if (!isHoveringMenu) {
      const timeout = setTimeout(() => {
        setHoveredProgram(null);
        setHoveredSubprogramType(null);
        setActiveProgram(null);
      }, 200);
      return () => clearTimeout(timeout);
    }
    // no cleanup here otherwise
  }, [isHoveringMenu]);

  // When hoveredProgram changes, set first subprogram type by default
  useEffect(() => {
    if (hoveredProgram?.subprograms?.length) {
      setHoveredSubprogramType(hoveredProgram.subprograms[0]);
    } else {
      setHoveredSubprogramType(null);
    }
  }, [hoveredProgram]);

  // Clear loading when user navigates with back/forward (popstate)
  useEffect(() => {
    const onPop = () => {
      setLoadingPath(null);
      if (clearTimeoutId) {
        window.clearTimeout(clearTimeoutId);
        setClearTimeoutId(null);
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [clearTimeoutId]);

  // helper to start loading + navigate
  function navigateWithLoading(href: string) {
    // show spinner for this href
    setLoadingPath(href);

    // safety: clear after 12s if something goes wrong
    const tid = window.setTimeout(() => {
      setLoadingPath(null);
      setClearTimeoutId(null);
    }, 12000);
    setClearTimeoutId(tid);

    // close mobile drawer if open
    setMobileMenuOpen(false);

    // perform navigation
    // router.push expects an absolute or relative path; we pass href as provided
    router.push(href);
  }

  // click handlers that map to your existing routes (keeps design)
  const handleProgramClick = (program: Program) => {
    navigateWithLoading(`/${program.slug}`);
  };

  const handleSubprogramClick = (sub: any) => {
    navigateWithLoading(`/${sub.slug}`);
  };

  const handleTypeClick = (subprogram: any, type: any) => {
    navigateWithLoading(`/${subprogram.slug}/${type.urlslug}`);
  };

  const handleShortTermClick = (programSlug: string, short: any) => {
    navigateWithLoading(`/${programSlug}/${short.urlslug}`);
  };

  // keep existing toggle function (unused for loading)
  const toggleProgram = (program: Program) => {
    setActiveProgram(activeProgram?.slug === program.slug ? null : program);
  };
  // const filterPrograms = programs.filter((e)=>e.slug!=="more")
  const filterPrograms = programs.map((program) => ({
    ...program,
    subprograms: program.subprograms?.map((sub) => ({
      ...sub,
      types: sub.types?.filter((type) => type.slug !== "bca"),
    })),
  }));
  const firstProgram = filterPrograms.find(
    (p: any) => p.slug === "fullstack-web",
  );
  const lastProgram = filterPrograms.find((p: any) => p.slug === "more"); // i made changes here for navbar

  const middlePrograms = programs.filter(
    (p: any) => p.slug !== "fullstack-web" && p.slug !== "more",
  );

  const orderedPrograms = [
    ...(firstProgram ? [firstProgram] : []),
    ...middlePrograms,
    ...(lastProgram ? [lastProgram] : []),
  ];
  return (
    <header className="w-full fixed top-0 left-0 z-50 flex flex-col transition-all duration-300">
      {/* Sticky Banner (unchanged) */}
      <div
        className={cn(
          "transition-all duration-500 overflow-hidden",
          bannerVisible ? "h-auto opacity-100" : "h-0 opacity-0",
        )}
      >
        <StickyBanner
          className="
      bg-gradient-to-b from-[#FF8533] to-[#FF8533]
      px-3 py-2
      flex items-center justify-between
      gap-1
    "
        >
          {/* LEFT: WhatsApp */}
          <a
            href="https://wa.me/9755996968"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-white text-xs font-semibold whitespace-nowrap"
          >
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M20.52 3.48A11.93 11.93 0 0 0 12 0a11.93 11.93 0 0 0-8.52 3.48A11.93 11.93 0 0 0 0 12c0 2.11.55 4.1 1.6 5.88L0 24l6.3-1.65A11.88 11.88 0 0 0 12 24c3.19 0 6.18-1.24 8.52-3.48A11.93 11.93 0 0 0 24 12a11.93 11.93 0 0 0-3.48-8.52Z" />
            </svg>
            <span className="hidden sm:inline">9755996968</span>
          </a>

          {/* CENTER: Announcement */}
          <p className="text-white text-xs font-medium text-center flex-1 truncate">
            Upskill Now With Cybrom technology
          </p>

          {/* RIGHT: Social Icons */}
          <div className="flex gap-2 whitespace-nowrap">
            <a
              href="https://facebook.com/cybromtechnologybhopal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="facebook"
            >
              <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.5c0-2.4 1.4-3.7 3.5-3.7 1 0 2 .2 2 .2v2.3h-1.1c-1.1 0-1.5.7-1.5 1.5V12h2.6l-.4 3h-2.2v7A10 10 0 0 0 22 12Z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com/company/cybrom-technology"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="linkedin"
            >
              <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.8 0-5 2.2-5 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5v-14c0-2.8-2.2-5-5-5zm-11.3 20h-3v-10h3v10zm-1.5-11.3c-1 0-1.7-.8-1.7-1.7s.8-1.7 1.7-1.7c1 0 1.7.8 1.7 1.7s-.8 1.7-1.7 1.7zm13.8 11.3h-3v-5.6c0-1.3-.5-2.1-1.6-2.1-.9 0-1.4.6-1.6 1.2-.1.2-.1.5-.1.7v5.8h-3v-10h3v1.3c.4-.7 1.2-1.7 2.9-1.7 2.1 0 3.7 1.4 3.7 4.4v6z" />
              </svg>
            </a>
          </div>
        </StickyBanner>
      </div>

      {/* Main Navbar (two-line on md using flex-col md:flex-row) - design preserved */}
      <nav
        className={cn(
          "flex flex-col md:flex-row md:items-center justify-between transition-all duration-300 z-50 backdrop-blur-sm px-4 md:px-12",
          scrolled
            ? "bg-white/90 py-3 md:py-3 w-full md:w-[90%] md:mx-auto rounded-none md:rounded-full shadow-md"
            : "bg-white/65 py-4 md:py-4 w-full md:w-full shadow-none",
        )}
      >
        {/* Left: Logo + mobile toggle */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.svg"
              alt="Logo"
              loading="lazy"
              width={scrolled ? 90 : 110}
              height={scrolled ? 30 : 35}
              className="w-auto h-auto"
            />
          </Link>

          {/* Mobile Toggle (keeps original icon/text) */}
          <button
            className="md:hidden text-2xl text-gray-700 ml-2"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="open mobile menu"
          >
            ☰
          </button>
        </div>

        {/* Center: Menu (wraps to two lines when there are many items AND md layout keeps two-line look) */}
        <ul className="hidden md:flex items-center justify-center gap-3 flex-1 mt-2 md:mt-0 flex-wrap">
          {orderedPrograms?.map((program: any) => (
            <li
              key={program._id}
              onMouseEnter={() => {
                setHoveredProgram(program);
                setActiveProgram(program);
                setIsHoveringMenu(true);
              }}
              onMouseLeave={() => {
                setIsHoveringMenu(false);
              }}
            >
              {/* keep button look; clicking shows loader beside text */}
              {hoveredProgram?.slug !== "more" ? (
                <button
                  onClick={() => handleProgramClick(program)}
                  className={cn(
                    "flex items-center cursor-pointer gap-1 px-2 py-2 rounded-md text-slate-800 font-semibold transition text-md",
                    activeProgram?.slug === program.slug && isHoveringMenu
                      ? "bg-blue-100"
                      : "hover:bg-blue-100",
                  )}
                >
                  {program.title}
                  {/* loader shown when clicked */}
                  {loadingPath === `/${program.slug}` ? (
                    <Loader2 className="ml-1 h-4 w-4 animate-spin text-blue-600" />
                  ) : (
                    <ChevronDown
                      className={cn(
                        "transition-transform duration-300 ml-0.5",
                        activeProgram?.slug === program.slug && isHoveringMenu
                          ? "rotate-180"
                          : "rotate-0",
                      )}
                      size={14}
                    />
                  )}
                </button>
              ) : (
                <span className="flex items-center gap-1 px-2 py-2 text-slate-800 font-semibold text-md">
                  {program.title}
                  <ChevronDown
                    className={cn(
                      "transition-transform duration-300 ml-0.5",
                      activeProgram?.slug === program.slug && isHoveringMenu
                        ? "rotate-180"
                        : "rotate-0",
                    )}
                    size={14}
                  />
                </span>
              )}
            </li>
          ))}
        </ul>

        {/* Right: Contact (keeps original ShinyButton and styling) */}
        <div className="flex items-center gap-3 mt-2 md:mt-0">
          <Link href="/contacts">
            <ShinyButton className="hidden sm:inline-flex px-4 py-2.5 bg-[#DB5616] rounded-xl justify-center items-center shadow-[0px_4px_15px_rgba(0,0,0,0.15),inset_0px_4px_4px_rgba(255,255,255,0.35),inset_0px_-4px_4px_rgba(0,0,0,0.3)] text-white text-base font-bold leading-normal transition-all duration-200 ease-in-out hover:brightness-110 active:translate-y-[2px]">
              Contact Us
            </ShinyButton>
          </Link>
        </div>
      </nav>

      {/* Dropdown Section (hover-based, unchanged structure) */}
      <AnimatePresence>
        {hoveredProgram && (
          <motion.section
            className={cn(
              "hidden md:flex absolute rounded-2xl left-1/2 -translate-x-1/2 w-full md:w-2/3 bg-white shadow-xl border border-gray-200 z-50 overflow-hidden",
              scrolled ? "top-[63px]" : "top-[128px]",
            )}
            onMouseEnter={() => setIsHoveringMenu(true)}
            onMouseLeave={() => {
              setIsHoveringMenu(false);
              setHoveredProgram(null);
              setActiveProgram(null);
            }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {/* Left Section: Subprograms */}
            <aside className="w-1/3 border-r-2 p-6 max-h-[420px] overflow-y-auto">
              <h2 className="text-base font-bold border-b-2 pb-2 mb-4">
                {activeProgram?.title || ""}
              </h2>

              <ul className="space-y-2">
                {hoveredProgram?.subprograms?.map((sub: any) => (
                  <li key={sub.slug}>
                    <button
                      onClick={() => handleSubprogramClick(sub)}
                      onMouseEnter={() => setHoveredSubprogramType(sub)}
                      className={cn(
                        "flex items-start justify-between cursor-pointer w-full px-3 py-2 rounded-md font-medium text-slate-800 hover:bg-blue-100 transition",
                        hoveredSubprogramType?.slug === sub.slug &&
                          "bg-blue-100",
                      )}
                    >
                      <span className="text-left leading-snug">
                        {sub.title}
                      </span>

                      {loadingPath === `/${sub.slug}` ? (
                        <Loader2 className="h-4 w-4 animate-spin text-blue-600 mt-1 mr-2 shrink-0" />
                      ) : (
                        <ChevronRight className="mt-1 shrink-0" size={16} />
                      )}
                    </button>
                  </li>
                ))}
              </ul>

              {Array.isArray(hoveredProgram?.shorttermprograms) &&
                hoveredProgram.shorttermprograms.length > 0 && (
                  <>
                    <h2 className="text-base font-bold border-b-2 pb-2 mt-6 mb-3">
                      Short-Term Programs
                    </h2>

                    <ul className="space-y-2">
                      {hoveredProgram.shorttermprograms.map((short: any) => (
                        <li key={short.slug}>
                          <button
                            onClick={() =>
                              handleShortTermClick(hoveredProgram.slug, short)
                            }
                            className="flex items-center justify-between w-full px-3 py-2 rounded-md font-medium text-slate-800 hover:bg-orange-300 transition"
                          >
                            <span>{short.title}</span>

                            {loadingPath ===
                            `/${hoveredProgram.slug}/${short.urlslug}` ? (
                              <Loader2 className="h-4 w-4 animate-spin text-orange-600 mr-2" />
                            ) : null}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
            </aside>

            {/* Right Section: Types */}
            <section className="w-2/3 p-6 max-h-[420px] overflow-y-auto">
              <h2 className="text-base font-bold border-b-2 pb-2 mb-4">
                {hoveredSubprogramType?.title || ""}
              </h2>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {hoveredSubprogramType?.types?.map((type: any) => {
                  return (
                    <li key={type.slug}>
                      <button
                        onClick={() =>
                          handleTypeClick(hoveredSubprogramType, type)
                        }
                        className="flex items-center gap-3 p-4 hover:bg-blue-100 rounded-lg text-slate-800 transition w-full text-left"
                      >
                        {type.imageUrl && (
                          <img
                            src={type.imageUrl}
                            alt={type.title}
                            width={32}
                            height={32}
                            className="w-8 h-8 object-contain"
                          />
                        )}
                        <div className="flex flex-col w-full">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold">
                              {type.title}
                            </p>
                            {/* loader if this specific type path is loading */}
                            {loadingPath ===
                            `/${hoveredSubprogramType.slug}/${type.urlslug}` ? (
                              <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                            ) : null}
                          </div>
                          <p className="text-xs text-gray-500">
                            {hoveredProgram?.title}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          </motion.section>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {/* {hoveredProgram?.slug === "more" && (
  <motion.section
    className={cn(
      "hidden md:flex absolute rounded-2xl left-1/2 -translate-x-1/2 w-full md:w-2/3 bg-white shadow-xl z-50 overflow-hidden",
      scrolled ? "top-[63px]" : "top-[128px]"
    )}
    onMouseEnter={() => setIsHoveringMenu(true)}
    onMouseLeave={() => {
      setIsHoveringMenu(false);
      setHoveredProgram(null);
      setActiveProgram(null);
    }}
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.25, ease: "easeInOut" }}
  >
  <aside className="p-6 max-h-[420px] overflow-y-auto">
  <h2 className="text-base font-bold pb-2 mb-4">
    {activeProgram?.title || ""}
  </h2>

  <ul className="columns-2 gap-4">
    {hoveredProgram.subprograms?.map((sub: any) => (
      <li key={sub.slug} className="break-inside-avoid mb-2">
        <button
          onClick={() => handleSubprogramClick(sub)}
          onMouseEnter={() => setHoveredSubprogramType(sub)}
          className={cn(
            "flex items-center justify-between w-full px-3 py-2 rounded-md font-medium text-slate-800 hover:bg-blue-100 transition",
            hoveredSubprogramType?.slug === sub.slug && "bg-blue-100"
          )}
        >
          <span>{sub.title}</span>
          {loadingPath === `/${sub.slug}` ? (
            <Loader2 className="h-4 w-4 animate-spin text-blue-600 mr-2" />
          ) : (
            <ChevronRight size={16} />
          )}
        </button>
      </li>
    ))}
  </ul>
</aside>

  </motion.section>
)} */}
      </AnimatePresence>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setMobileMenuOpen(false)}
          />

          <aside className="fixed top-0 left-0 w-72 h-full bg-white text-slate-800 z-50 shadow-lg p-6 overflow-y-auto border-r border-gray-200">
            {/* Header */}
            <header className="flex justify-between items-center mb-6">
              <Image
                src="/images/logo.svg"
                alt="Logo"
                width={120}
                height={40}
                loading="lazy"
              />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-bold text-gray-700"
                aria-label="close mobile menu"
              >
                ✕
              </button>
            </header>

            <nav className="flex flex-col space-y-2">
              {programs.map((program) => (
                <div
                  key={program._id}
                  className="border rounded-lg overflow-hidden"
                >
                  <div className="flex justify-between items-center bg-gray-50 hover:bg-gray-100">
                    {/* Program link (click shows loader) */}
                    <button
                      onClick={() => {
                        handleProgramClick(program);
                        setMobileMenuOpen(false);
                      }}
                      className="flex-1 px-4 py-3 text-left font-semibold block"
                    >
                      <span className="inline-flex items-center gap-2">
                        {program.title}
                        {loadingPath === `/${program.slug}` && (
                          <Loader2 className="inline h-4 w-4 animate-spin text-blue-600" />
                        )}
                      </span>
                    </button>

                    {/* Toggle button for expanding subprograms */}
                    <button
                      className="px-4 py-3 text-gray-700 font-bold"
                      onClick={() =>
                        setActiveMobileProgram((prev) =>
                          prev === program._id ? null : program._id,
                        )
                      }
                      aria-label={`toggle ${program.title}`}
                    >
                      {activeMobileProgram === program._id ? "−" : "+"}
                    </button>
                  </div>

                  {/* Subprograms */}
                  {activeMobileProgram === program._id && (
                    <div className="bg-white px-4 py-2 space-y-2">
                      {program.subprograms?.map((sub) => (
                        <div key={sub.slug}>
                          {/* Subprogram link */}
                          <button
                            onClick={() => {
                              handleSubprogramClick(sub);
                              setMobileMenuOpen(false);
                            }}
                            className="text-sm font-semibold block w-full text-left"
                          >
                            <span className="inline-flex items-center gap-2">
                              {sub.title}
                              {loadingPath === `/${sub.slug}` && (
                                <Loader2 className="inline h-4 w-4 animate-spin text-blue-600" />
                              )}
                            </span>
                          </button>

                          {/* Types */}
                          <ul className="ml-3 mt-1 space-y-1 border-l border-gray-300 pl-3">
                            {sub.types?.map((type) => (
                              <li key={type.slug}>
                                <button
                                  onClick={() => {
                                    handleTypeClick(sub, type);
                                    setMobileMenuOpen(false);
                                  }}
                                  className="block text-sm text-gray-700"
                                >
                                  <span className="inline-flex items-center gap-2">
                                    {type.title}
                                    {loadingPath ===
                                      `/${sub.slug}/${type.urlslug}` && (
                                      <Loader2 className="inline h-4 w-4 animate-spin text-blue-600" />
                                    )}
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}

                      {/* Short-term programs */}
                      {program.shorttermprograms?.length > 0 && (
                        <div className="mt-2">
                          <p className="text-sm font-semibold mb-1">
                            Short-Term Programs
                          </p>
                          <ul className="space-y-1">
                            {program.shorttermprograms.map((short) => (
                              <li key={short.slug}>
                                <button
                                  onClick={() => {
                                    handleShortTermClick(program.slug, short);
                                    setMobileMenuOpen(false);
                                  }}
                                  className="block text-sm text-gray-700"
                                >
                                  <span className="inline-flex items-center gap-2">
                                    {short.title}
                                    {loadingPath ===
                                      `/${program.slug}/${short.urlslug}` && (
                                      <Loader2 className="inline h-4 w-4 animate-spin text-orange-600" />
                                    )}
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Contact button */}
              <div className="mt-4">
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <ShinyButton className="w-full justify-center">
                    Contact Us
                  </ShinyButton>
                </Link>
              </div>
            </nav>
          </aside>
        </>
      )}
    </header>
  );
}
