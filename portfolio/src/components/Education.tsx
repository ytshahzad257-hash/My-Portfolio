import { GraduationCap, BookOpen } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-12 sm:py-16 md:py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 md:mb-12 text-center">
          Education
        </h2>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 md:p-12 border border-slate-700 shadow-2xl max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
            <div className="p-3 bg-cyan-600/20 rounded-lg flex-shrink-0">
              <GraduationCap className="text-cyan-400" size={32} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                Bachelor of Science in Computer Science
              </h3>
              <p className="text-cyan-400 text-base sm:text-lg mb-2">
                Kohat University of Science and Technology
              </p>
              <p className="text-slate-400 mb-4 text-sm sm:text-base">
                2021 – 2025
              </p>
              <div className="inline-block px-3 sm:px-4 py-2 bg-cyan-600/20 rounded-lg border border-cyan-600/30">
                <span className="text-white font-semibold text-sm sm:text-base">CGPA: 3.33 / 4.00</span>
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-slate-700">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="text-cyan-400 flex-shrink-0" size={24} />
              <h4 className="text-lg sm:text-xl font-semibold text-white">
                Relevant Coursework
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-300 text-sm sm:text-base">Cybersecurity Fundamentals</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-300 text-sm sm:text-base">Network Security</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-300 text-sm sm:text-base">Software Engineering</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-300 text-sm sm:text-base">Database Systems</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-300 text-sm sm:text-base">Computer Networks</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-300 text-sm sm:text-base">Operating Systems</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-300 text-sm sm:text-base">Cryptography</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-300 text-sm sm:text-base">Web Application Development</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
