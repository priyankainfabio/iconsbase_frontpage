import { useEffect, useRef, useState } from "react";
import logo from "./assets/logo.png";
import demoVideo from "./assets/ai-demo.mp4";
import { motion } from "framer-motion";

export default function App() {
  const canvasRef = useRef(null);
  const [openVideo, setOpenVideo] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let particles = [];
    const numParticles = 80;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: Math.random() * 0.4 - 0.2,
        dy: Math.random() * 0.4 - 0.2,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(
            particles[i].x - particles[j].x,
            particles[i].y - particles[j].y
          );

          if (dist < 120) {
            ctx.strokeStyle = "rgba(245,197,24,0.08)";
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245,197,24,0.6)";
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    draw();
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div className="text-white bg-[#05070D] relative overflow-hidden">

      {/* BACKGROUND */}
      <canvas ref={canvasRef} className="absolute w-full h-full opacity-30" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/noise.png')]"></div>

      {/* NAVBAR */}
<nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm">
  <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">

    <img src={logo} alt="IconsBase Logo" className="h-12" />

    {/* MENU LINKS */}
    <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
      <a href="#programs" className="hover:text-black transition">Programs</a>
      <a href="#tools" className="hover:text-black transition">Tools</a>
      <a href="#testimonials" className="hover:text-black transition">Success</a>
      <a href="#faq" className="hover:text-black transition">FAQ</a>
    </div>

    <div className="flex gap-3">
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noreferrer"
        className="border border-gray-300 text-black px-5 py-3 rounded-xl hover:bg-black hover:text-white transition"
      >
        Book Demo
      </a>

      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noreferrer"
        className="relative overflow-hidden bg-yellow-400 text-black px-7 py-4 rounded-xl font-semibold shadow-[0_0_40px_rgba(250,204,21,0.25)] hover:scale-105 hover:shadow-[0_0_70px_rgba(250,204,21,0.6)] transition duration-300 group"
      >
        <span className="relative z-10">Apply Now →</span>
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/60 to-transparent"></span>
      </a>
    </div>

  </div>
</nav>

      {/* HERO */}
<section className="relative min-h-screen flex items-center px-6 md:px-16 pt-32 pb-20 z-10 overflow-hidden">

  {/* background glow */}
  <div className="absolute top-24 left-20 w-72 h-72 bg-yellow-400/10 blur-[120px] rounded-full"></div>
  <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-400/10 blur-[140px] rounded-full"></div>

  <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">

    {/* LEFT */}
    <div>
      <div className="inline-flex items-center gap-2 border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 rounded-full text-xs text-yellow-300 mb-6 shadow-[0_0_30px_rgba(250,204,21,0.15)]">
        ✨ No experience needed • Real projects • Placement support
      </div>

      <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
        Build AI skills.
        <br />
        Create projects.
        <br />
        <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
          Get hired faster.
        </span>
      </h1>
      <p className="mt-4 text-gray-400 text-sm">
        For students, freshers & career switchers
      </p>

      <p className="mt-6 text-gray-400 text-lg max-w-xl">
        Learn AI Marketing, Web Development, Video Creation and Design with
        real projects, portfolio building, mentorship and placement support.
      </p>

      <div className="mt-0 flex flex-wrap gap-4">
        <div className="mt-6 flex flex-wrap gap-3 text-xs">
          {[
            "⭐ 4.8/5 rating",
            "✔ 1200+ students",
            "✔ Real projects",
            "✔ Placement support",
          ].map((item, i) => (
            <span
              key={i}
              className="border border-yellow-400/30 px-3 py-1 rounded-full text-gray-300"
            >
              {item}
            </span>
          ))}
        </div>
        <button className="bg-yellow-400 text-black px-7 py-4 rounded-xl font-semibold shadow-[0_0_40px_rgba(250,204,21,0.25)] hover:scale-105 transition">
          Apply Now →
        </button>

        <button
          onClick={() => setOpenVideo(true)}
          className="px-7 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
        >
          ▶ Watch Demo
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg">
        <div className="border border-white/10 bg-white/5 rounded-xl p-4">
          <h3 className="text-2xl font-bold text-yellow-300">12K+</h3>
          <p className="text-xs text-gray-400">Students</p>
        </div>

        <div className="border border-white/10 bg-white/5 rounded-xl p-4">
          <h3 className="text-2xl font-bold text-yellow-300">92%</h3>
          <p className="text-xs text-gray-400">Placement</p>
        </div>

        <div className="border border-white/10 bg-white/5 rounded-xl p-4">
          <h3 className="text-2xl font-bold text-yellow-300">₹18L+</h3>
          <p className="text-xs text-gray-400">Top hike</p>
        </div>
      </div>
    </div>

    {/* RIGHT PREMIUM VIDEO CARD */}
    <div className="relative">

      {/* decorative floating cards */}
      <div className="absolute -top-10 -left-8 bg-white text-black px-5 py-4 rounded-2xl shadow-2xl hidden md:block z-20">
        <p className="text-xs text-gray-500">Current cohort</p>
        <p className="font-bold">Only 12 seats left</p>
      </div>

      <a
          href="https://wa.me/919999999999"
          target="_blank"
          className="fixed bottom-6 right-6 z-50 bg-yellow-400 text-black px-5 py-4 rounded-2xl shadow-[0_0_45px_rgba(250,204,21,0.45)] hidden md:block group overflow-hidden transition duration-300 hover:scale-110 hover:bg-yellow-300 hover:shadow-[0_0_70px_rgba(250,204,21,0.75)]"
        >
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/70 to-transparent"></span>

          <span className="relative z-10 block text-xs opacity-80">
            Next step
          </span>

          <span className="relative z-10 block font-bold">
            Book free demo →
          </span>
        </a>

      <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-yellow-400/70 via-white/20 to-transparent shadow-[0_0_80px_rgba(250,204,21,0.18)]">
        <div className="bg-[#090B12]/95 backdrop-blur-xl rounded-[28px] p-5 border border-white/10">

          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-xl font-semibold">IconsBase Career Preview</h3>
              <p className="text-xs text-gray-400">AI learning journey dashboard</p>
            </div>

            <span className="text-xs bg-green-400/10 text-green-400 border border-green-400/20 px-3 py-1 rounded-full">
              ● Live
            </span>
          </div>

          <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-yellow-400/70 via-white/20 to-transparent shadow-[0_0_80px_rgba(250,204,21,0.18)] float-slow">
            <video
              src={demoVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full aspect-video object-cover opacity-90 group-hover:opacity-100 transition"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 pointer-events-none"></div>

            <button
              onClick={() => setOpenVideo(true)}
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-yellow-400 text-black flex items-center justify-center text-2xl shadow-[0_0_50px_rgba(250,204,21,0.45)] hover:scale-110 transition"
            >
              ▶
            </button>

            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div>
                <p className="text-xs text-gray-300">Program preview</p>
                <p className="font-semibold">AI career roadmap</p>
              </div>

              <p className="text-xs text-yellow-300 border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 rounded-full">
                15 sec demo
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-5">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <p className="text-xs text-gray-400">Projects</p>
              <p className="font-bold">Real-world</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <p className="text-xs text-gray-400">Support</p>
              <p className="font-bold">Mentorship</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <p className="text-xs text-gray-400">Outcome</p>
              <p className="font-bold">Job-ready</p>
            </div>
          </div>

        </div>
      </div>
    </div>

  </div>
</section>

      {/* VIDEO MODAL */}
      {openVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="w-[90%] md:w-[700px] relative">
            <video src={demoVideo} controls autoPlay className="w-full rounded-xl" />
            <button
              onClick={() => setOpenVideo(false)}
              className="absolute top-2 right-2 text-white text-xl"
            >
              ✕
            </button>
          </div>
        </div>
      )}


      {/* PROGRAM SNAPSHOT */}
<section className="relative z-10 px-6 md:px-16 py-24">
  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-14">
      <p className="text-yellow-300 text-sm mb-3">IconsBase Course Snapshot</p>
      <h2 className="text-3xl md:text-5xl font-bold">
        India’s AI + Digital Marketing Career Program
      </h2>
      <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
        Learn AI tools, SEO, performance ads, funnels, content systems and real campaign execution with internship and placement support.
      </p>
    </div>

    <div className="grid md:grid-cols-4 gap-6">
      {[
        ["73+", "Course Modules"],
        ["25+", "Certifications"],
        ["100%", "Job Placement Support"],
        ["6 Months", "Career Program"],
      ].map((item, i) => (
        <div
          key={i}
          className="card-glow bg-white/5 border border-white/10 rounded-2xl p-6 text-center transition duration-300 hover:-translate-y-2"
        >
          <h3 className="text-4xl font-bold text-yellow-300">{item[0]}</h3>
          <p className="text-gray-400 mt-2">{item[1]}</p>
        </div>
      ))}
    </div>

  </div>
</section>

{/* HOW IT WORKS */}
<section className="relative z-10 px-6 md:px-16 pb-24">
  <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

    <div>
      <p className="text-yellow-300 text-sm mb-3">Learning Journey</p>
      <h2 className="text-3xl md:text-5xl font-bold leading-tight">
        From beginner to job-ready marketer.
      </h2>
      <p className="text-gray-400 mt-5">
        IconsBase should not feel like just a course website. Make it feel like a career transformation system.
      </p>

      <div className="mt-8 space-y-4">
        {[
          ["01", "Learn AI-first marketing skills"],
          ["02", "Work on live campaign projects"],
          ["03", "Build portfolio + case studies"],
          ["04", "Prepare for interviews + placement"],
        ].map((step, i) => (
          <div
            key={i}
            className="group flex gap-5 bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-yellow-400/50 transition"
          >
            <div className="w-12 h-12 rounded-xl bg-yellow-400 text-black flex items-center justify-center font-bold group-hover:scale-110 transition">
              {step[0]}
            </div>
            <div>
              <h3 className="font-semibold text-lg">{step[1]}</h3>
              <p className="text-gray-400 text-sm">
                Practical training with mentor guidance and outcome-focused execution.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="relative">
      <div className="absolute -inset-6 bg-yellow-400/10 blur-3xl rounded-full"></div>

      <div className="relative bg-[#090B12] border border-white/10 rounded-[28px] p-6 shadow-2xl float-slow">
        <div className="flex justify-between mb-6">
          <div>
            <h3 className="font-semibold text-xl">Student Progress</h3>
            <p className="text-gray-400 text-sm">AI career roadmap</p>
          </div>
          <span className="text-green-400 text-sm">● Active</span>
        </div>

        {[
          ["AI Tools", "90%"],
          ["SEO + Ads", "75%"],
          ["Portfolio", "65%"],
          ["Interview Prep", "50%"],
        ].map((bar, i) => (
          <div key={i} className="mb-5">
            <div className="flex justify-between text-sm mb-2">
              <span>{bar[0]}</span>
              <span className="text-yellow-300">{bar[1]}</span>
            </div>
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-yellow-400 rounded-full"
                style={{ width: bar[1] }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>

  </div>
</section>

{/* WHAT YOU WILL BECOME */}
<section className="relative z-10 px-6 md:px-16 py-28 overflow-hidden">
  <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yellow-400/10 blur-[150px] rounded-full"></div>

  <div className="max-w-7xl mx-auto text-center relative z-10">

    <p className="text-yellow-300 text-sm mb-3">Career Outcomes</p>

    <h2 className="text-4xl md:text-6xl font-bold mb-5">
      What can you become?
    </h2>

    <p className="text-gray-400 max-w-2xl mx-auto mb-14">
      Build job-ready skills for high-demand roles in marketing, AI content,
      analytics, funnels and growth teams.
    </p>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {[
        ["📈", "Digital Marketing Specialist", "Run ads, funnels & campaigns"],
        ["🔍", "SEO Expert", "Rank websites with AI workflows"],
        ["💰", "PPC Specialist", "Manage paid ads & performance"],
        ["📱", "Social Media Manager", "Create content systems & growth"],
        ["▶️", "YouTube Marketer", "Build video-first growth channels"],
        ["🛒", "E-commerce Marketer", "Scale product sales online"],
        ["🎯", "Lead Generation Expert", "Build predictable lead systems"],
        ["📊", "Marketing Analyst", "Track data & improve ROI"],
      ].map((role, i) => (
        <div
          key={i}
          className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-2xl p-6 text-left hover:border-yellow-400/50 hover:-translate-y-2 transition duration-300"
        >
          <span className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-yellow-400/10 to-transparent transition"></span>

          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition">
              {role[0]}
            </div>

            <h3 className="font-bold text-lg mb-2">
              {role[1]}
            </h3>

            <p className="text-gray-400 text-sm">
              {role[2]}
            </p>

            <div className="mt-5 text-xs text-yellow-300">
              High-demand role →
            </div>
          </div>
        </div>
      ))}
    </div>

  </div>
</section>

{/* SCHOLARSHIP + COUNSELLING CTA */}
<section className="relative z-10 px-6 md:px-16 pb-28">
  <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[36px] border border-yellow-400/20 bg-gradient-to-br from-yellow-400/15 via-white/5 to-transparent p-8 md:p-12">

    <div className="absolute -top-20 -right-20 w-80 h-80 bg-yellow-400/20 blur-[120px] rounded-full"></div>
    <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-yellow-400/10 blur-[120px] rounded-full"></div>

    <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">

      {/* LEFT */}
      <div>
        <p className="text-yellow-300 text-sm mb-3">
          Scholarship + Free Career Counselling
        </p>

        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
          Not sure which course is right for you?
        </h2>

        <p className="text-gray-400 mt-5 max-w-xl">
          Book a free counselling call and get guidance on the best course,
          scholarship options, fees, roadmap and career opportunities.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <span className="border border-yellow-400/30 text-gray-300 px-4 py-2 rounded-full">
            ✔ Scholarship available
          </span>
          <span className="border border-yellow-400/30 text-gray-300 px-4 py-2 rounded-full">
            ✔ Limited seats
          </span>
          <span className="border border-yellow-400/30 text-gray-300 px-4 py-2 rounded-full">
            ✔ Free guidance
          </span>
        </div>
      </div>

      {/* RIGHT */}
      <div className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

        {[
          ["01", "Choose your career goal"],
          ["02", "Get course recommendation"],
          ["03", "Check scholarship eligibility"],
          ["04", "Start your learning roadmap"],
        ].map((item, i) => (
          <div
            key={i}
            className="flex gap-4 py-4 border-b border-white/10 last:border-0"
          >
            <div className="w-10 h-10 rounded-xl bg-yellow-400 text-black flex items-center justify-center font-bold">
              {item[0]}
            </div>

            <div>
              <p className="font-semibold">{item[1]}</p>
              <p className="text-gray-400 text-sm">
                Simple step-by-step guidance before enrollment.
              </p>
            </div>
          </div>
        ))}

        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noreferrer"
          className="mt-6 relative overflow-hidden w-full bg-yellow-400 text-black py-4 rounded-xl font-bold group hover:scale-105 transition inline-flex justify-center"
        >
          <span className="relative z-10">Book Free Counselling →</span>
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/70 to-transparent"></span>
        </a>

      </div>
    </div>
  </div>
</section>



      {/* PREMIUM COURSE SECTION */}
<section id="programs" className="relative z-10 px-6 md:px-16 py-28 overflow-hidden">

  <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-yellow-400/10 blur-[160px] rounded-full"></div>

  <div className="max-w-7xl mx-auto relative z-10">

    {/* HEADING */}
    <div className="text-center mb-16">
      <p className="text-yellow-300 text-sm mb-3">
        ✦ Our Programs ✦
      </p>

      <h2 className="text-4xl md:text-6xl font-bold leading-tight">
        Choose your career path
      </h2>

      <p className="text-gray-400 mt-5 max-w-3xl mx-auto">
        Industry-focused programs designed to get you job-ready with real skills,
        projects, mentorship and placement support.
      </p>
    </div>

    <div className="grid lg:grid-cols-3 gap-8 items-stretch">

      {/* LEFT CARD */}
      <div className="group relative bg-white/5 border border-white/10 rounded-[30px] p-8 overflow-hidden hover:-translate-y-3 hover:border-purple-400/50 transition duration-300">

        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-purple-500/15 to-transparent transition"></div>

        <div className="relative z-10">

          <div className="flex items-start gap-5 mb-6">
            <div className="w-20 h-20 rounded-2xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-4xl shadow-[0_0_45px_rgba(168,85,247,0.25)]">
              💻
            </div>

            <div>
              <span className="inline-block bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                12 Weeks
              </span>

              <h3 className="text-2xl font-bold leading-tight">
                AI Website Development
              </h3>

              <p className="text-yellow-300 font-bold mt-2">
                ₹25,000 <span className="text-gray-400 text-sm font-normal">/ course</span>
              </p>
            </div>
          </div>

          <p className="text-gray-400 text-sm mb-6">
            Master AI-powered web development with modern frameworks & real-world projects.
          </p>

          <div className="space-y-3 text-sm text-gray-300 mb-8">
            {[
              "React, Next.js & Modern Frameworks",
              "AI Integration in Web Apps",
              "Full-Stack Development",
              "Portfolio Building Projects",
              "Git & Version Control",
              "Deployment & Hosting",
              "Paid Internship Opportunity",
              "1-on-1 Code Reviews",
            ].map((item, i) => (
              <p key={i} className="flex gap-3 border-b border-white/5 pb-2">
                <span className="text-purple-400">✔</span>
                {item}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              ["</>", "Real Projects"],
              ["👥", "Mentorship"],
              ["🏅", "Certificate"],
            ].map((item, i) => (
              <div key={i} className="bg-purple-500/10 border border-purple-400/20 rounded-xl p-3 text-center">
                <p className="text-lg">{item[0]}</p>
                <p className="text-[11px] text-gray-300">{item[1]}</p>
              </div>
            ))}
          </div>

          <button className="w-full border border-purple-400/40 text-purple-300 py-4 rounded-xl font-semibold hover:bg-purple-500/10 transition">
            View Details →
          </button>

        </div>
      </div>

      {/* CENTER MASTER CARD */}
      <div className="relative rounded-[34px] p-[1px] bg-gradient-to-br from-yellow-300 via-yellow-500 to-orange-500 shadow-[0_0_100px_rgba(250,204,21,0.35)] scale-100 lg:scale-105">

        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20">
          <span className="bg-yellow-400 text-black px-6 py-2 rounded-full text-xs font-bold shadow-lg">
            ⭐ MOST RECOMMENDED
          </span>
        </div>

        <div className="relative bg-[#090B12] rounded-[34px] p-8 h-full overflow-hidden">

          <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-400/20 blur-[100px] rounded-full"></div>

          <div className="relative z-10">

            <div className="flex items-center gap-5 mb-6">
              <div className="w-20 h-20 rounded-2xl bg-yellow-400 text-black flex items-center justify-center text-4xl shadow-[0_0_50px_rgba(250,204,21,0.45)]">
                🚀
              </div>

              <div>
                <p className="inline-block bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                  16 Weeks · All-in-One Track
                </p>

                <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                  AI Career Master Program
                </h3>
              </div>
            </div>

            <p className="text-gray-400 text-sm mb-6">
              Master marketing, web, design and video using AI tools with real projects,
              mentorship, internship and placement support.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 flex justify-between items-center gap-4">
              <div>
                <p className="text-gray-400 text-sm">Program Fee</p>
                <p className="text-5xl font-bold text-yellow-300 mt-1">₹50,000</p>
                <p className="text-green-400 text-xs mt-2">
                  Save ₹30,000 vs individual courses
                </p>
              </div>

              <div className="border border-yellow-400/40 rounded-xl p-4 text-center hidden sm:block">
                <p className="text-xs text-yellow-300">Best Value</p>
                <p className="text-3xl font-bold text-yellow-300">40%</p>
                <p className="text-xs text-gray-400">OFF</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-sm text-gray-300 mb-8">
              {[
                "AI Digital Marketing",
                "AI Web Development",
                "AI Video Creation",
                "AI Design",
                "Portfolio + Case Studies",
                "Real-world Projects",
                "Mentorship",
                "Placement Support",
              ].map((item, i) => (
                <p key={i} className="flex gap-3">
                  <span className="text-yellow-300">✔</span>
                  {item}
                </p>
              ))}
            </div>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              className="relative overflow-hidden w-full bg-yellow-400 text-black py-4 rounded-xl font-bold group hover:scale-105 transition inline-flex justify-center"
            >
              <span className="relative z-10">View Program Details →</span>
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/70 to-transparent"></span>
            </a>

          </div>
        </div>
      </div>

      {/* RIGHT CARD */}
      <div className="group relative bg-white/5 border border-white/10 rounded-[30px] p-8 overflow-hidden hover:-translate-y-3 hover:border-purple-400/50 transition duration-300">

        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-purple-500/15 to-transparent transition"></div>

        <div className="relative z-10">

          <div className="flex items-start gap-5 mb-6">
            <div className="w-20 h-20 rounded-2xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-4xl shadow-[0_0_45px_rgba(168,85,247,0.25)]">
              🎬
            </div>

            <div>
              <span className="inline-block bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                12 Weeks
              </span>

              <h3 className="text-2xl font-bold leading-tight">
                AI Video Creation
              </h3>

              <p className="text-yellow-300 font-bold mt-2">
                ₹25,000 <span className="text-gray-400 text-sm font-normal">/ course</span>
              </p>
            </div>
          </div>

          <p className="text-gray-400 text-sm mb-6">
            Learn cutting-edge AI video tools, editing techniques & production workflows.
          </p>

          <div className="space-y-3 text-sm text-gray-300 mb-8">
            {[
              "AI Video Editing Tools Mastery",
              "Professional Video Production",
              "Motion Graphics & Animation",
              "Color Grading & Effects",
              "YouTube & Social Media Content",
              "Video Marketing Strategies",
              "Paid Internship Opportunity",
              "Portfolio Showcase Creation",
            ].map((item, i) => (
              <p key={i} className="flex gap-3 border-b border-white/5 pb-2">
                <span className="text-purple-400">✔</span>
                {item}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              ["🎞", "Projects"],
              ["👥", "Mentorship"],
              ["🏅", "Certificate"],
            ].map((item, i) => (
              <div key={i} className="bg-purple-500/10 border border-purple-400/20 rounded-xl p-3 text-center">
                <p className="text-lg">{item[0]}</p>
                <p className="text-[11px] text-gray-300">{item[1]}</p>
              </div>
            ))}
          </div>

          <button className="w-full border border-purple-400/40 text-purple-300 py-4 rounded-xl font-semibold hover:bg-purple-500/10 transition">
            View Details →
          </button>

        </div>
      </div>

    </div>

    {/* BOTTOM BENEFITS */}
    <div className="mt-10 grid md:grid-cols-5 gap-4 bg-white/5 border border-white/10 rounded-2xl p-5">
      {[
        ["🛡", "100% Placement Support", "Resume, interviews & referrals"],
        ["👥", "Expert Mentorship", "Learn from professionals"],
        ["⏱", "Flexible Learning", "Live + recorded sessions"],
        ["📜", "Certificate", "Industry recognized"],
        ["🎧", "24x7 Support", "Always here to help"],
      ].map((item, i) => (
        <div key={i} className="flex gap-3 items-center">
          <div className="text-2xl text-yellow-300">{item[0]}</div>
          <div>
            <p className="font-semibold text-sm">{item[1]}</p>
            <p className="text-gray-400 text-xs">{item[2]}</p>
          </div>
        </div>
      ))}
    </div>

  </div>
</section>
{/* MOVING LOGO STRIP */}
<section id="tools" className="relative z-10 py-20 overflow-hidden">

  <div className="text-center mb-10">
    <p className="text-yellow-300 text-sm mb-2">
      Tools & Companies
    </p>

    <h2 className="text-3xl md:text-5xl font-bold">
      Learn tools. Work with real companies.
    </h2>
  </div>

  {/* fade edges */}
  <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#05070D] to-transparent z-20"></div>
  <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#05070D] to-transparent z-20"></div>

  <div className="overflow-hidden">

    <div className="flex gap-16 whitespace-nowrap logo-scroll">

      {/* DUPLICATE LIST FOR LOOP */}
      {[
        "ChatGPT",
        "Google Ads",
        "Meta",
        "Figma",
        "Canva",
        "WordPress",
        "React",
        "CapCut",
        "Midjourney",
        "Notion",
        "Amazon",
        "Shopify",
        "Webflow",
        "Startups",
        "Agencies",

        // duplicate (important for infinite loop)
        "ChatGPT",
        "Google Ads",
        "Meta",
        "Figma",
        "Canva",
        "WordPress",
        "React",
        "CapCut",
        "Midjourney",
        "Notion",
        "Amazon",
        "Shopify",
        "Webflow",
        "Startups",
        "Agencies",
      ].map((item, i) => (
        <div
          key={i}
          className="flex items-center gap-3 text-gray-400 text-lg hover:text-yellow-300 transition"
        >
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-yellow-300">
            ✦
          </div>
          {item}
        </div>
      ))}

    </div>

  </div>

</section>
{/* TESTIMONIALS */}
<motion.section
  id="testimonials"
  className="px-6 md:px-16 pb-28"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}>  
  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-14">
      <p className="text-yellow-300 text-sm mb-3">Student Success</p>

      <h2 className="text-4xl md:text-6xl font-bold">
        Real learners.
        <br />
        Real career growth.
      </h2>

      <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
        Show career results, confidence, project experience and placement support.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-6">
      {[
        {
          name: "Rohit Sharma",
          role: "Digital Marketer",
          text: "I had zero experience in marketing. After this program, I built my portfolio and got interview calls within weeks.",
          result: "Placed in 2 months",
        },
        {
          name: "Priya Verma",
          role: "Freelancer",
          text: "The AI tools and real projects helped me start freelancing while learning. The course felt practical, not theoretical.",
          result: "Started freelancing",
        },
        {
          name: "Amit Singh",
          role: "Web Developer",
          text: "The project-based approach gave me confidence. I learned how to build, present and explain my work professionally.",
          result: "Portfolio ready",
        },
      ].map((item, i) => (
        <div
          key={i}
          className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-[28px] p-7 hover:-translate-y-3 hover:border-yellow-400/50 transition duration-300 card-glow"
        >
          <span className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-yellow-400/10 to-transparent transition"></span>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold text-xl">
                {item.name.charAt(0)}
              </div>

              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-400 text-sm">{item.role}</p>
              </div>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed">
              “{item.text}”
            </p>

            <div className="mt-6 inline-flex bg-yellow-400/10 border border-yellow-400/20 text-yellow-300 px-4 py-2 rounded-full text-xs">
              ✔ {item.result}
            </div>
          </div>
        </div>
      ))}
    </div>

  </div>
</motion.section>
{/* FINAL CTA + LEAD FORM */}
<section className="relative z-10 px-6 md:px-16 pb-32">

  <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center bg-gradient-to-br from-yellow-400/10 to-white/5 border border-yellow-400/20 rounded-[32px] p-8 md:p-12 overflow-hidden">

    {/* LEFT */}
    <div>
      <p className="text-yellow-300 text-sm mb-3">
        Start Your AI Career
      </p>

      <h2 className="text-4xl md:text-5xl font-bold leading-tight">
  Ready to start your
  <br />
  AI career journey?
</h2>

      <p className="text-gray-400 mt-5">
        Join thousands of learners building real-world skills, working on projects,
        and getting placement support.
      </p>

      <div className="mt-8 grid sm:grid-cols-2 gap-4 text-sm">
  {[
    "No prior experience needed",
    "Real portfolio projects",
    "Placement support included",
    "Free career counselling",
  ].map((item, i) => (
    <div
      key={i}
      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-300"
    >
      ✔ {item}
    </div>
  ))}
</div>
    </div>

    {/* RIGHT FORM */}
    <div className="bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur">

      <form className="space-y-4">

        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-4 py-3 rounded-lg bg-transparent border border-white/10 focus:border-yellow-400 outline-none"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full px-4 py-3 rounded-lg bg-transparent border border-white/10 focus:border-yellow-400 outline-none"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full px-4 py-3 rounded-lg bg-transparent border border-white/10 focus:border-yellow-400 outline-none"
        />

        <select className="w-full px-4 py-3 rounded-lg bg-[#0B0F1A] text-white border border-white/10 focus:border-yellow-400 outline-none">
          <option>Select Program</option>
          <option>AI Career Master Program</option>
          <option>AI Digital Marketing</option>
          <option>AI Web Development</option>
        </select>

        <button className="relative overflow-hidden w-full bg-yellow-400 text-black py-4 rounded-xl font-bold group hover:scale-105 transition">

          <span className="relative z-10">
            Apply Now →
          </span>

          {/* shine effect */}
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/70 to-transparent"></span>

        </button>

      </form>

    </div>

  </div>

</section>


{/* FAQ */}
<section id="faq" className="relative z-10 px-6 md:px-16 py-28 overflow-hidden">
  <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yellow-400/10 blur-[150px] rounded-full"></div>

  <div className="max-w-5xl mx-auto relative z-10">

    <div className="text-center mb-14">
      <p className="text-yellow-300 text-sm mb-3">
        ✦ FAQ ✦
      </p>

      <h2 className="text-4xl md:text-6xl font-bold">
        Questions students ask
      </h2>

      <p className="text-gray-400 mt-4">
        Everything you need to know before joining IconsBase.
      </p>
    </div>

    <div className="space-y-4">
      {[
        [
          "Do I need prior experience?",
          "No. The program is beginner-friendly. You only need basic computer knowledge and willingness to learn."
        ],
        [
          "Will I work on real projects?",
          "Yes. You will work on practical projects that help you build a portfolio and show your skills to employers."
        ],
        [
          "Is placement support included?",
          "Yes. You get resume guidance, interview preparation, portfolio support and placement assistance."
        ],
        [
          "Can I book a free counselling call?",
          "Yes. You can book a free counselling call to understand the right program, fees, roadmap and scholarship options."
        ],
        [
          "Will I get a certificate?",
          "Yes. You will receive a certificate after completing the program and required projects."
        ],
      ].map((faq, i) => (
        <details
          key={i}
          className="group relative overflow-hidden bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-yellow-400/50 transition duration-300"
        >
          <summary className="cursor-pointer list-none flex justify-between items-center gap-4 font-semibold text-lg">
            <span>{faq[0]}</span>

            <span className="w-9 h-9 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 flex items-center justify-center group-open:rotate-45 transition">
              +
            </span>
          </summary>

          <p className="text-gray-400 mt-4 leading-relaxed">
            {faq[1]}
          </p>
        </details>
      ))}
    </div>

  </div>
</section>

{/* FOOTER */}
<footer className="relative z-10 bg-[#05070D] border-t border-white/10 px-6 md:px-16 py-16 overflow-hidden">

  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-yellow-400/5 blur-[120px] rounded-full"></div>

  <div className="max-w-7xl mx-auto relative z-10">

    <div className="grid md:grid-cols-4 gap-10">

      <div>
        <img src={logo} alt="IconsBase Logo" className="h-14 mb-4" />

        <p className="text-gray-400 text-sm max-w-xs">
          Build real AI skills, work on projects and get career support to land your first job.
        </p>

        <div className="mt-5 flex gap-3 text-xs">
          <span className="border border-yellow-400/30 text-yellow-300 px-3 py-1 rounded-full">
            AI Skills
          </span>
          <span className="border border-yellow-400/30 text-yellow-300 px-3 py-1 rounded-full">
            Career Support
          </span>
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-4">Quick Links</h4>
        <ul className="space-y-3 text-gray-400 text-sm">
          <li className="hover:text-yellow-300 cursor-pointer transition">Programs</li>
          <li className="hover:text-yellow-300 cursor-pointer transition">Pricing</li>
          <li className="hover:text-yellow-300 cursor-pointer transition">Success Stories</li>
          <li className="hover:text-yellow-300 cursor-pointer transition">FAQ</li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold mb-4">Programs</h4>
        <ul className="space-y-3 text-gray-400 text-sm">
          <li>AI Career Master Program</li>
          <li>AI Website Development</li>
          <li>AI Video Creation</li>
          <li>AI Digital Marketing</li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold mb-4">Contact</h4>
        <ul className="space-y-3 text-gray-400 text-sm">
          <li>hello@iconsbase.com</li>
          <li>+91 99999 99999</li>
          <li>Jaipur, Rajasthan</li>
        </ul>

        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex bg-yellow-400 text-black px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
        >
          Book Demo →
        </a>
      </div>

    </div>

    <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
      <p>© 2025 IconsBase. All rights reserved.</p>

      <div className="flex gap-4 mt-4 md:mt-0">
        <span className="hover:text-white cursor-pointer">Privacy</span>
        <span className="hover:text-white cursor-pointer">Terms</span>
        <span className="hover:text-white cursor-pointer">Cookies</span>
      </div>
    </div>

  </div>
</footer>

    </div>
  );
}