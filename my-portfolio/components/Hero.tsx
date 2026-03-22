export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <h1 className="text-6xl md:text-8xl font-bold mb-6">
          Hi, I'm <span className="text-blue-500">Your Name</span>
        </h1>
        <p className="text-2xl md:text-4xl text-zinc-400 mb-8">
          Full Stack Developer & Designer
        </p>
        <div className="flex gap-4 justify-center">
          <a href="#projects" className="px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-zinc-200 transition">
            View My Work
          </a>
          <a href="#contact" className="px-8 py-3 border border-white rounded-full hover:bg-white/10 transition">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}