import { FileText } from 'lucide-react';
import myImage from '../assets/My_Passport_Size_Pic.jpeg';

export default function Hero() {
  return (
    <section style={{"marginTop": "80px"}} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-blue-950 to-slate-900">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(6, 182, 212, 0.15) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-px bg-cyan-400 transform rotate-45 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-24 h-px bg-cyan-400 transform -rotate-12 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-1/4 left-1/2 w-40 h-px bg-cyan-400 transform rotate-30 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-1/4 w-28 h-px bg-cyan-400 transform rotate-60 animate-pulse" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute bottom-1/3 right-1/2 w-36 h-px bg-cyan-400 transform -rotate-45 animate-pulse" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="mt-10 mb-6 inline-block">
        <div className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full bg-linear-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-2xl shadow-cyan-500/50 mx-auto p-1">
          <img className="w-full h-full rounded-full object-fit" src={myImage} alt="My Passport Size Picture" />
        </div>
      </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight leading-tight">
          Muhammad Shahzad Khadim
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-cyan-400 mb-6 font-light max-w-4xl mx-auto px-4">
          Hands-on experience | Analytical Problem Solving | Offensive Security Expertise
        </p>

        {/* <p className="text-lg md:text-xl text-slate-300 mb-4 max-w-4xl mx-auto leading-relaxed">
          Islamabad, Pakistan
        </p> */}

        {/* <div className="flex justify-center gap-4 mb-8">
          <a href="mailto:studyofficial257@gmail.com" className="text-slate-300 hover:text-cyan-400 transition-colors">
            <Mail size={24} />
          </a>
          <a href="https://www.linkedin.com/in/muhammad-shahzad-585b90343" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-cyan-400 transition-colors">
            <Linkedin size={24} />
          </a>
        </div> */}

        <div className="mb-8 md:mb-12 max-w-4xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight">
            Engineering Secure, Scalable, and Resilient Digital Systems for Critical Environments
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            Cybersecurity professional specializing in web application security, network defense,
            secure architecture design, and vulnerability research
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 px-4">
          <a href="#projects" className="px-6 sm:px-8 py-3 sm:py-4 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg shadow-cyan-600/50 text-sm sm:text-base">
            <FileText className="inline mr-2" size={18} />
            View Research & Projects
          </a>
          <a href="#contact" className="px-6 sm:px-8 py-3 sm:py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
