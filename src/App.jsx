
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-on-scroll')

    document.documentElement.classList.add('js-motion')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => {
        element.classList.add('is-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <main className="min-h-screen bg-[#111111] text-[#f5f2e8]">

      {/* NAVBAR */}
      <nav className="animate-fade-down mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-7 lg:px-12">

        {/* LOGO */}
        <a href="#" className="text-3xl font-black tracking-tighter">
          A<span className="text-[#f4d629]">.</span>S
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-8 text-xs font-semibold tracking-widest sm:flex">
          <a href="#about" className="transition-colors hover:text-[#f4d629]">
            ABOUT
          </a>
          <a href="#toolkit" className="transition-colors hover:text-[#f4d629]">
            TOOLKIT
          </a>
          <a href="#work" className="transition-colors hover:text-[#f4d629]">
            WORK
          </a>
          <a href="#contact" className="transition-colors hover:text-[#f4d629]">
            CONTACT
          </a>
        </div>

        {/* MOBILE NAVIGATION */}
        <details className="relative sm:hidden">

          <summary className="cursor-pointer list-none border border-white/20 px-4 py-3 text-xs font-bold tracking-widest text-white">
            MENU +
          </summary>

          <div className="absolute right-0 top-full z-50 mt-3 flex min-w-44 flex-col border border-white/10 bg-[#191919] p-3 shadow-xl">

            <a href="#about" className="px-3 py-3 text-xs font-bold text-white hover:text-[#f4d629]">
              ABOUT
            </a>

            <a href="#toolkit" className="px-3 py-3 text-xs font-bold text-white hover:text-[#f4d629]">
              TOOLKIT
            </a>

            <a href="#work" className="px-3 py-3 text-xs font-bold text-white hover:text-[#f4d629]">
              WORK
            </a>

            <a href="#contact" className="px-3 py-3 text-xs font-bold text-white hover:text-[#f4d629]">
              CONTACT
            </a>

          </div>

        </details>

        {/* CONTACT BUTTON */}
        <a
          href="#contact"
          className="hidden border border-[#f4d629] px-4 py-3 text-xs font-bold tracking-wider text-[#f4d629] transition-all hover:bg-[#f4d629] hover:text-black sm:inline-flex"
        >
          LET'S TALK ↗
        </a>

      </nav>

      {/* HERO SECTION */}
      <section className="animate-fade-up mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-16 lg:grid-cols-2 lg:px-12 lg:py-24">

        {/* LEFT CONTENT */}
        <div>

          <p className="mb-8 text-xs font-bold tracking-[0.3em] text-[#f4d629]">
            INFORMATICS STUDENT / DEVELOPER
          </p>

          <h1 className="text-7xl font-black leading-[0.85] tracking-[-0.07em] sm:text-8xl lg:text-[110px]">
            HELLO,
            <br />
            I'M
            <br />
            <span className="text-[#f4d629]">ASEP.</span>
          </h1>

          <p className="mt-10 max-w-lg text-lg leading-relaxed text-[#aaaaaa]">
            I'm an Informatics student learning to build
            useful digital experiences while exploring
            Web Development, Machine Learning, and IoT.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">

            <a
              href="#work"
              className="bg-[#f4d629] px-7 py-4 text-sm font-black text-black transition-transform hover:-translate-y-1"
            >
              EXPLORE MY WORK ↗
            </a>

            <a
              href="#about"
              className="text-xs font-bold tracking-widest text-white hover:text-[#f4d629]"
            >
              MORE ABOUT ME ↓
            </a>

          </div>

        </div>

        {/* RIGHT VISUAL — PROFESSIONAL PORTRAIT */}
        <div className="relative mx-auto w-full max-w-[470px]">

          {/* YELLOW FRAME */}
          <div className="absolute -right-3 -top-3 z-0 h-full w-full border border-[#f4d629]" />

          {/* PROFILE IMAGE */}
          <div className="relative z-10 aspect-square overflow-hidden bg-[#252525]">

            <img
              src="/images/profile.jpg"
              alt="Portrait of Asep Saepullah"
              className="h-full w-full object-cover object-center"
            />

            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* IMAGE CAPTION */}
            <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">

              <p className="text-xs font-bold tracking-[0.3em] text-[#f4d629]">
                INFORMATICS STUDENT
              </p>

              <h2 className="mt-3 text-4xl font-black tracking-tighter text-white sm:text-5xl">
                ASEP
                <br />
                SAEPULLAH.
              </h2>

            </div>

          </div>

          {/* IMAGE FOOTER */}
          <div className="relative z-10 mt-5 flex items-center justify-between text-[10px] font-bold tracking-[0.2em] text-[#999999]">
            <span>PERSONAL PORTFOLIO</span>
            <span>2026 ©</span>
          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="reveal-on-scroll border-t border-white/10 bg-[#171717] px-6 py-24 lg:px-12 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">

          {/* SECTION LABEL */}
          <div className="mb-16 flex items-center gap-4">
            <span className="h-px w-12 bg-[#f4d629]" />
            <p className="text-xs font-bold tracking-[0.3em] text-[#f4d629]">
              01 — GET TO KNOW ME
            </p>
          </div>

          <div className="grid gap-16 lg:grid-cols-2">

            {/* LEFT CONTENT */}
            <div>
              <h2 className="text-5xl font-black leading-[0.9] tracking-tighter sm:text-7xl">
                MORE THAN
                <br />
                JUST A
                <br />
                <span className="text-[#f4d629]">
                  DEVELOPER.
                </span>
              </h2>

              <p className="mt-8 max-w-md text-lg leading-relaxed text-[#aaaaaa]">
                Curious mind. Continuous learner.
                Always looking for something new to build.
              </p>
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex flex-col justify-center">

              <p className="text-xl leading-relaxed text-[#eeeeee]">
                I'm Asep, an Informatics student with
                a strong interest in technology and
                software development.
              </p>

              <p className="mt-6 leading-relaxed text-[#999999]">
                My journey focuses on learning Web Development
                while exploring Machine Learning and Internet
                of Things. I enjoy turning ideas into practical
                projects, experimenting with new technologies,
                and improving my skills through hands-on experience.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">

                <div>
                  <p className="text-3xl font-black text-[#f4d629]">
                    01.
                  </p>
                  <h3 className="mt-2 font-bold text-white">
                    WEB DEVELOPMENT
                  </h3>
                  <p className="mt-2 text-sm text-[#999999]">
                    Building digital experiences.
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-black text-[#f4d629]">
                    02.
                  </p>
                  <h3 className="mt-2 font-bold text-white">
                    MACHINE LEARNING
                  </h3>
                  <p className="mt-2 text-sm text-[#999999]">
                    Exploring intelligent technology.
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-black text-[#f4d629]">
                    03.
                  </p>
                  <h3 className="mt-2 font-bold text-white">
                    INTERNET OF THINGS
                  </h3>
                  <p className="mt-2 text-sm text-[#999999]">
                    Connecting software and hardware.
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-black text-[#f4d629]">
                    04.
                  </p>
                  <h3 className="mt-2 font-bold text-white">
                    CONTINUOUS LEARNING
                  </h3>
                  <p className="mt-2 text-sm text-[#999999]">
                    Growing through experimentation.
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* TOOLKIT SECTION */}
      <section
        id="toolkit"
        className="reveal-on-scroll border-t border-white/10 bg-[#111111] px-6 py-24 lg:px-12 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADER */}
          <div className="mb-16">
            <p className="mb-8 text-xs font-bold tracking-[0.3em] text-[#f4d629]">
              02 — TOOLS & TECHNOLOGY
            </p>

            <h2 className="text-5xl font-black tracking-tighter sm:text-7xl">
              MY <span className="text-[#f4d629]">TOOLKIT.</span>
            </h2>

            <p className="mt-6 max-w-xl leading-relaxed text-[#999999]">
              Technologies, tools, and skills I'm exploring
              and using to turn ideas into practical projects.
            </p>
          </div>

          {/* SKILL CARDS */}
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {/* CARD 1 */}
            <div className="group border border-white/10 bg-[#191919] p-7 transition-all duration-300 hover:border-[#f4d629]">

              <div className="mb-10 flex items-center justify-between">
                <span className="text-4xl font-black text-[#f4d629]">
                  01.
                </span>
                <span className="text-xs tracking-widest text-[#777777]">
                  FRONTEND
                </span>
              </div>

              <h3 className="mb-6 text-xl font-black text-white">
                WEB DEVELOPMENT
              </h3>

              <div className="space-y-4">

                {[
                  ["HTML & CSS", "FOUNDATION"],
                  ["JavaScript", "FOUNDATION"],
                  ["React", "LEARNING"],
                  ["Tailwind CSS", "LEARNING"],
                ].map(([name, status]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between border-b border-white/10 pb-3"
                  >
                    <span className="text-sm text-[#dddddd]">
                      {name}
                    </span>

                    <span className="text-[10px] font-bold tracking-wider text-[#f4d629]">
                      {status}
                    </span>
                  </div>
                ))}

              </div>
            </div>

            {/* CARD 2 */}
            <div className="group border border-white/10 bg-[#191919] p-7 transition-all duration-300 hover:border-[#f4d629]">

              <div className="mb-10 flex items-center justify-between">
                <span className="text-4xl font-black text-[#f4d629]">
                  02.
                </span>
                <span className="text-xs tracking-widest text-[#777777]">
                  PROGRAMMING
                </span>
              </div>

              <h3 className="mb-6 text-xl font-black text-white">
                CODE & DATA
              </h3>

              <div className="space-y-4">

                {[
                  ["Python", "BEGINNER"],
                  ["C++", "FOUNDATION"],
                  ["SQL", "FOUNDATION"],
                  ["Machine Learning", "EXPLORING"],
                ].map(([name, status]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between border-b border-white/10 pb-3"
                  >
                    <span className="text-sm text-[#dddddd]">
                      {name}
                    </span>

                    <span className="text-[10px] font-bold tracking-wider text-[#f4d629]">
                      {status}
                    </span>
                  </div>
                ))}

              </div>
            </div>

            {/* CARD 3 */}
            <div className="group border border-white/10 bg-[#191919] p-7 transition-all duration-300 hover:border-[#f4d629] md:col-span-2 xl:col-span-1">

              <div className="mb-10 flex items-center justify-between">
                <span className="text-4xl font-black text-[#f4d629]">
                  03.
                </span>
                <span className="text-xs tracking-widest text-[#777777]">
                  WORKFLOW
                </span>
              </div>

              <h3 className="mb-6 text-xl font-black text-white">
                TOOLS & SYSTEMS
              </h3>

              <div className="space-y-4">

                {[
                  ["Git & GitHub", "PROJECT USE"],
                  ["Visual Studio Code", "DAILY TOOL"],
                  ["ESP32 & Wokwi", "PROJECT USE"],
                  ["ThingSpeak", "PROJECT USE"],
                ].map(([name, status]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between border-b border-white/10 pb-3"
                  >
                    <span className="text-sm text-[#dddddd]">
                      {name}
                    </span>

                    <span className="text-[10px] font-bold tracking-wider text-[#f4d629]">
                      {status}
                    </span>
                  </div>
                ))}

              </div>
            </div>

          </div>

          {/* FOOTNOTE */}
          <p className="mt-8 text-xs leading-relaxed text-[#777777]">
            Always learning, experimenting, and improving through
            hands-on projects and continuous practice.
          </p>

        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="work"
        className="reveal-on-scroll border-t border-white/10 bg-[#111111] px-6 py-24 lg:px-12 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADER */}
          <div className="mb-16">
            <p className="mb-8 text-xs font-bold tracking-[0.3em] text-[#f4d629]">
              03 — SELECTED WORKS
            </p>

            <h2 className="text-5xl font-black tracking-tighter sm:text-7xl">
              SELECTED <span className="text-[#f4d629]">PROJECTS.</span>
            </h2>

            <p className="mt-6 max-w-xl leading-relaxed text-[#999999]">
              A collection of projects, experiments, and
              ideas I've been working on throughout my
              development journey.
            </p>
          </div>

          {/* PROJECT GRID */}
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {/* PROJECT 01 */}
            <article className="group overflow-hidden border border-white/10 bg-[#191919] transition-all duration-300 hover:border-[#f4d629]">

              <div className="flex min-h-64 flex-col justify-between bg-[#f4d629] p-7 text-black transition-transform duration-500 group-hover:scale-[1.02]">

                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest">
                    PROJECT / 001
                  </span>
                  <span className="text-xs font-bold">
                    IOT SYSTEM
                  </span>
                </div>

                <div>
                  <p className="text-sm font-bold tracking-widest">
                    SMART AGRICULTURE
                  </p>

                  <h3 className="mt-3 text-4xl font-black leading-none tracking-tighter">
                    SMART
                    <br />
                    SOIL.
                  </h3>
                </div>

                <p className="text-xs font-bold">
                  ESP32 — SOIL MONITORING
                </p>

              </div>

              <div className="p-7">

                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#f4d629]">
                    01 / IOT
                  </span>
                  <span className="text-[10px] font-bold text-[#999999]">
                    PROTOTYPE
                  </span>
                </div>

                <h3 className="text-xl font-black text-white">
                  Smart Agriculture IoT Dashboard
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#999999]">
                  An ESP32-based IoT dashboard for monitoring soil
                  pH, moisture, temperature, and automated pump
                  and fertilizer status through real-time data.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["ESP32", "ThingSpeak", "Chart.js", "Wokwi"].map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 px-3 py-2 text-[10px] font-bold text-[#cccccc]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/asepsaipullah09-ui/dashboard-iot"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 block border-t border-white/10 pt-5 text-xs font-bold tracking-widest text-[#f4d629] transition-colors hover:text-white"
                >
                  EXPLORE GITHUB ↗
                </a>

              </div>
            </article>

            {/* PROJECT 02 */}
            <article className="group overflow-hidden border border-white/10 bg-[#191919] transition-all duration-300 hover:border-[#f4d629]">

              <div className="flex min-h-64 flex-col justify-between bg-[#e8e4d8] p-7 text-black transition-transform duration-500 group-hover:scale-[1.02]">

                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest">
                    PROJECT / 002
                  </span>
                  <span className="text-xs font-bold">
                    WEB APP
                  </span>
                </div>

                <div>
                  <p className="text-sm font-bold tracking-widest">
                    MODERN FRONTEND
                  </p>

                  <h3 className="mt-3 text-4xl font-black leading-none tracking-tighter">
                    REACT
                    <br />
                    LANDING PAGE.
                  </h3>
                </div>

                <p className="text-xs font-bold">
                  PERSONAL FINANCE APPLICATION
                </p>

              </div>

              <div className="p-7">

                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#f4d629]">
                    02 / WEB
                  </span>
                  <span className="text-[10px] font-bold text-[#999999]">
                    IN DEVELOPMENT
                  </span>
                </div>

                <h3 className="text-xl font-black text-white">
                  React Landing Page
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#999999]">
                  A modern landing page built with React,
                  featuring reusable components, responsive
                  layouts, and clean frontend architecture.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["React", "Vite", "JavaScript", "CSS"].map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 px-3 py-2 text-[10px] font-bold text-[#cccccc]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/asepsaipullah09-ui/react-landing-page"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 block border-t border-white/10 pt-5 text-xs font-bold tracking-widest text-[#f4d629] transition-colors hover:text-white"
                >
                  EXPLORE GITHUB ↗
                </a>

                <a
                  href="https://react-landing-page-gold-one.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 block text-xs font-bold tracking-widest text-white transition-colors hover:text-[#f4d629]"
                >
                  VIEW LIVE DEMO ↗
                </a>

              </div>
            </article>

            {/* PROJECT 03 */}
            <article className="group overflow-hidden border border-white/10 bg-[#191919] transition-all duration-300 hover:border-[#f4d629] md:col-span-2 xl:col-span-1">

              <div className="flex min-h-64 flex-col justify-between bg-[#d9d4c5] p-7 text-black transition-transform duration-500 group-hover:scale-[1.02]">

                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest">
                    PROJECT / 003
                  </span>
                  <span className="text-xs font-bold">
                    DATA & AI
                  </span>
                </div>

                <div>
                  <p className="text-sm font-bold tracking-widest">
                    FRONTEND PRACTICE
                  </p>

                  <h3 className="mt-3 text-4xl font-black leading-none tracking-tighter">
                    TO-DO
                    <br />
                    APP.
                  </h3>
                </div>

                <p className="text-xs font-bold">
                  MY LEARNING JOURNEY
                </p>

              </div>

              <div className="p-7">

                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#f4d629]">
                    03 / AI
                  </span>
                  <span className="text-[10px] font-bold text-[#999999]">
                    LEARNING JOURNEY
                  </span>
                </div>

                <h3 className="text-xl font-black text-white">
                  Interactive To-Do App
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#999999]">
                  An interactive task management application
                  built to practice JavaScript fundamentals
                  and frontend development.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["HTML", "CSS", "JavaScript"].map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 px-3 py-2 text-[10px] font-bold text-[#cccccc]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/asepsaipullah09-ui/todo-app"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 block border-t border-white/10 pt-5 text-xs font-bold tracking-widest text-[#f4d629] transition-colors hover:text-white"
                >
                  EXPLORE GITHUB ↗
                </a>

              </div>
            </article>

          </div>

          {/* BOTTOM TEXT */}
          <div className="mt-16 border-t border-white/10 pt-8">
            <p className="text-sm text-[#777777]">
              MORE IDEAS. MORE EXPERIMENTS. MORE TO BUILD.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="reveal-on-scroll border-t border-white/10 bg-[#171717] px-6 py-24 lg:px-12 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADER */}
          <p className="mb-10 text-xs font-bold tracking-[0.3em] text-[#f4d629]">
            04 — GET IN TOUCH
          </p>

          <div className="grid gap-16 lg:grid-cols-2">

            {/* LEFT CONTENT */}
            <div>
              <h2 className="text-6xl font-black leading-[0.9] tracking-tighter sm:text-8xl">
                LET'S
                <br />
                BUILD
                <br />
                <span className="text-[#f4d629]">
                  SOMETHING.
                </span>
              </h2>

              <p className="mt-10 max-w-lg text-lg leading-relaxed text-[#aaaaaa]">
                Have an idea, project, or opportunity?
                I'm always interested in learning,
                collaborating, and building meaningful
                digital experiences.
              </p>

              <a
                href="https://github.com/asepsaipullah09-ui"
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex items-center gap-4 bg-[#f4d629] px-8 py-5 text-sm font-black text-black transition-all hover:-translate-y-1 hover:bg-white"
              >
                LET'S CONNECT
                <span className="text-xl">↗</span>
              </a>
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex flex-col justify-center">

              <div className="border-y border-white/10 py-8">

                <p className="mb-8 text-xs font-bold tracking-[0.3em] text-[#777777]">
                  FIND ME ONLINE
                </p>

                {/* GITHUB */}
                <a
                  href="https://github.com/asepsaipullah09-ui"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-white/10 py-7"
                >
                  <div>
                    <p className="text-xl font-black text-white transition-colors group-hover:text-[#f4d629]">
                      GITHUB
                    </p>
                    <p className="mt-2 text-sm text-[#888888]">
                      github.com/asepsaipullah09-ui
                    </p>
                  </div>
                  <span className="text-2xl text-[#f4d629] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>

                {/* EMAIL */}
                <a
                  href="mailto:asep.saipullah09@gmail.com"
                  className="group flex items-center justify-between py-7"
                >
                  <div>
                    <p className="text-xl font-black text-white transition-colors group-hover:text-[#f4d629]">
                      EMAIL
                    </p>
                    <p className="mt-2 text-sm text-[#888888]">
                      asep.saipullah09@gmail.com
                    </p>
                  </div>
                  <span className="text-2xl text-[#f4d629] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>

              </div>

              <div className="mt-10">
                <p className="text-xs font-bold tracking-[0.3em] text-[#f4d629]">
                  CURRENTLY FOCUSED ON
                </p>

                <p className="mt-5 text-2xl font-black leading-relaxed text-white">
                  WEB DEVELOPMENT.
                  <br />
                  MACHINE LEARNING.
                  <br />
                  <span className="text-[#777777]">
                    CONTINUOUS LEARNING.
                  </span>
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#111111] px-6 py-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

          <a
            href="#"
            className="text-2xl font-black tracking-tighter text-white"
          >
            A<span className="text-[#f4d629]">.</span>S
          </a>

          <p className="text-center text-xs text-[#777777]">
            DESIGNED & BUILT BY ASEP © 2026
          </p>

          <a
            href="#"
            className="text-xs font-bold tracking-widest text-[#f4d629] transition-colors hover:text-white"
          >
            BACK TO TOP ↑
          </a>

        </div>
      </footer>

    </main>
  )
}

export default App