import { Microscope } from 'lucide-react';

const researchAreas = [
  "Web Application Security",
  "Network Defense Systems",
  "Secure Software Architecture",
  "Cyber Threat Intelligence",
  "Secure Next-Generation Communication Systems",
  "Critical Infrastructure Protection"
];

export default function Research() {
  return (
    <section id="research" className="py-12 sm:py-16 md:py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Research Interests
        </h2>
        <p className="text-slate-400 text-center mb-8 md:mb-12 text-base sm:text-lg">
          Academic Focus for Graduate Research
        </p>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 md:p-12 border border-slate-700 shadow-2xl max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start gap-4 mb-6 sm:mb-8">
            <div className="p-3 bg-cyan-600/20 rounded-lg flex-shrink-0">
              <Microscope className="text-cyan-400" size={32} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight">
                Areas of Academic Inquiry
              </h3>
              <p className="text-slate-300 leading-relaxed mb-6 text-sm sm:text-base">
                My research interests lie at the intersection of theoretical cybersecurity principles and
                practical system implementation. I am particularly drawn to problems involving the design
                and analysis of secure systems that must operate reliably in adversarial environments.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {researchAreas.map((area, index) => (
              <div key={index} className="flex items-start gap-3 p-3 sm:p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-slate-200 font-medium text-sm sm:text-base leading-tight">
                  {area}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-6 sm:pt-8 border-t border-slate-700">
            <h4 className="text-lg sm:text-xl font-semibold text-white mb-4">
              Research Philosophy
            </h4>
            <p className="text-slate-300 leading-relaxed mb-4 text-sm sm:text-base">
              I approach cybersecurity research with a focus on developing practical, deployable solutions
              grounded in rigorous theoretical foundations. My work emphasizes the security requirements of
              critical systems where failures have significant real-world consequences.
            </p>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              I am particularly interested in exploring the security challenges posed by emerging communication
              technologies and the development of defensive mechanisms that can adapt to evolving threat landscapes.
              My goal is to contribute to the advancement of secure system design through both theoretical analysis
              and empirical evaluation of security mechanisms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
