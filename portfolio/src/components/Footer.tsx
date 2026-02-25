import { Mail, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
              <span className="text-cyan-400">Muhammad Shahzad</span> Khadim
            </h3>
            <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
              Cybersecurity Analyst specializing in secure systems engineering and vulnerability research
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#about" className="block text-slate-400 hover:text-cyan-400 transition-colors text-sm sm:text-base">About</a>
              <a href="#experience" className="block text-slate-400 hover:text-cyan-400 transition-colors text-sm sm:text-base">Experience</a>
              <a href="#projects" className="block text-slate-400 hover:text-cyan-400 transition-colors text-sm sm:text-base">Projects</a>
              <a href="#contact" className="block text-slate-400 hover:text-cyan-400 transition-colors text-sm sm:text-base">Contact</a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
            <div className="flex gap-3 sm:gap-4">
              <a href="mailto:studyofficial257@gmail.com" className="p-2 sm:p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                <Mail className="text-cyan-400" size={20} />
              </a>
              <a href="https://www.linkedin.com/in/muhammad-shahzad-585b90343" target="_blank" rel="noopener noreferrer" className="p-2 sm:p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                <Linkedin className="text-cyan-400" size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-400 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base">
            <span>Built with</span>
            <Heart className="text-cyan-400" size={16} />
            <span>© 2025 Muhammad Shahzad Khadim. All rights reserved.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
