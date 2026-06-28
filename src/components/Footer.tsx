const Footer = () => {
  return (
    <footer className="bg-[#111111] text-[#d4d4d4] py-16 px-6 md:px-12 w-full font-mono text-[10px] md:text-xs tracking-widest flex flex-col justify-between min-h-[50vh]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full font-medium">
        <div className="flex flex-col gap-1">
          <p>Java Full Stack Developer</p>
          <p>Spring Boot · React.js · MySQL</p>
          <p>Hyderabad, India</p>
        </div>
        <div className="flex flex-col gap-1 md:items-center">
          <p>Open to full-time opportunities</p>
          <a href="#projects" className="underline hover:text-white transition-colors mt-1 underline-offset-4 decoration-1">View Work</a>
        </div>
        <div className="flex flex-col gap-1 md:items-end">
          <p>Available Worldwide (Remote)</p>
          <p>{new Date().getFullYear()}</p>
        </div>
      </div>

      <div className="w-full flex justify-center items-center py-20 md:py-24 overflow-hidden">
        <h2
          style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.08em' }}
          className="text-[12vw] md:text-[10vw] leading-none select-none text-[#f4f4f4] w-full text-center"
        >
          SAIRAM AJJA !!!
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full items-end font-medium">
        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
            <a href="https://linkedin.com/in/sairam-ajja-73b282330" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors underline-offset-4 decoration-1">LinkedIn</a>
            <a href="https://github.com/Sairam-1410" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors underline-offset-4 decoration-1">GitHub</a>
            <a href="#contact" className="underline hover:text-white transition-colors underline-offset-4 decoration-1 font-bold">Contact</a>
          </div>
          <p className="text-white/60 font-mono text-[9px] md:text-[10px]">
            &copy; {new Date().getFullYear()} Sairam Ajja | Built with React & Vite
          </p>
        </div>
        <div className="flex flex-col gap-1 md:items-center">
          <a href="mailto:ajjasairam1410@gmail.com" className="underline hover:text-white transition-colors underline-offset-4 decoration-1 lowercase">ajjasairam1410@gmail.com</a>
          <a href="tel:+918897618355" className="hover:text-white transition-colors mt-1">+91-8897618355</a>
        </div>
        <div className="flex flex-col gap-1 md:items-end">
          <p className="text-white/40">Beerumguda, Hyderabad 502032</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
