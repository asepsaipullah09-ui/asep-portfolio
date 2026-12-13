
function App() {
  return (
    <main className="min-h-screen bg-[#111111] text-[#f5f2e8]">

      {/* NAVBAR */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">

        <a href="#" className="text-3xl font-black tracking-tighter">
          A<span className="text-[#f4d629]">.</span>S
        </a>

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

        <a
          href="mailto:asepsaepullah09@gmail.com"
          className="border border-[#f4d629] px-4 py-3 text-xs font-bold tracking-wider text-[#f4d629] transition-all hover:bg-[#f4d629] hover:text-black"
        >
          LET'S TALK ↗
        </a>

      </nav>

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-16 lg:grid-cols-2 lg:px-12 lg:py-24">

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
            I build digital experiences and explore
            the intersection of Web Development,
            Machine Learning, and Technology.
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

        {/* RIGHT VISUAL */}
        <div className="relative">

          <div className="flex min-h-[420px] flex-col justify-between bg-[#f4d629] p-8 text-black sm:min-h-[500px] sm:p-12">

            <div className="flex items-start justify-between">
              <span className="text-xs font-black tracking-widest">
                PERSONAL PORTFOLIO
              </span>

              <span className="text-xs font-bold">
                2026 ©
              </span>
            </div>

            <div>
              <p className="text-sm font-bold tracking-[0.3em]">
                MY PHILOSOPHY
              </p>

              <h2 className="mt-5 text-5xl font-black leading-[0.9] tracking-tighter sm:text-7xl">
                LEARN.
                <br />
                BUILD.
                <br />
                INNOVATE.
              </h2>
            </div>

            <div className="flex items-end justify-between border-t border-black/30 pt-5">
              <p className="text-xs font-bold tracking-widest">
                ASPIRING DEVELOPER
              </p>

              <span className="text-4xl font-black">A.</span>
            </div>

          </div>

          <div className="absolute -bottom-4 -right-3 -z-10 h-full w-full border border-[#f4d629]" />

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="border-t border-white/10 bg-[#171717] px-6 py-24 lg:px-12 lg:py-32"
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
        className="border-t border-white/10 bg-[#111111] px-6 py-24 lg:px-12 lg:py-32"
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

    </main>
  )
}

export default App