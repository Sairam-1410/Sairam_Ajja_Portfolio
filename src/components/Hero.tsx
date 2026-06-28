import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: 'ease-out' });
  }, []);

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-black">
      <img
        src="/assets/hero.png"
        alt="Sairam Ajja"
        className="absolute top-0 left-0 w-full h-full object-cover object-center z-0"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/10 z-10 pointer-events-none" />

      <div className="absolute inset-0 z-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center items-start text-left w-full h-full">
        <div className="flex flex-col items-start text-left max-w-lg lg:max-w-xl w-full">
          <h1
            data-aos="fade-up"
            data-aos-delay="50"
            className="text-white text-4xl sm:text-5xl md:text-6xl font-black mb-5 tracking-tight leading-[1.05]"
          >
            Hi, I'm <br />
            <span
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontStyle: 'italic', letterSpacing: '0.02em' }}
              className="text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.15)] text-4xl sm:text-5xl md:text-6xl"
            >
              SAIRAM AJJA
            </span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-white/90 text-sm md:text-base lg:text-lg font-medium mb-3 max-w-sm md:max-w-md leading-relaxed drop-shadow-sm"
          >
            Java Full Stack Developer
          </p>
          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="text-white/75 text-xs md:text-sm font-medium mb-8 max-w-sm md:max-w-md leading-relaxed drop-shadow-sm"
          >
            Building scalable web applications with Spring Boot, React.js & Microservices. Based in Hyderabad, India.
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="flex flex-row items-center gap-4 w-full flex-wrap"
          >
            <a
              href="#projects"
              className="px-6 py-2.5 md:px-7 md:py-3 text-xs md:text-sm rounded-full bg-white text-black font-bold hover:bg-neutral-100 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg inline-block text-center"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-2.5 md:px-7 md:py-3 text-xs md:text-sm rounded-full bg-black/10 border border-white text-white font-bold hover:bg-white/10 transition-all duration-300 backdrop-blur-md transform hover:-translate-y-0.5 inline-block text-center"
            >
              Contact Me
            </a>
            <a
              href="/assets/Sairam_Ajja_Resume.docx"
              download="Sairam_Ajja_Resume.docx"
              className="flex items-center gap-2 px-6 py-2.5 md:px-7 md:py-3 text-xs md:text-sm rounded-full bg-[#ff2a2a]/80 border border-white/20 text-white font-bold hover:bg-[#ff2a2a] transition-all duration-300 backdrop-blur-md transform hover:-translate-y-0.5 text-center"
            >
              <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Resume
            </a>
          </div>
        </div>
      </div>

      <div
        data-aos="fade-up"
        data-aos-delay="800"
        className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
      >
        <div className="animate-bounce">
          <svg className="w-5 h-5 text-white opacity-70" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
