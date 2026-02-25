import { Award, CheckCircle } from 'lucide-react';

const certifications = [
  {
    title: "Google Foundations of Cybersecurity",
    issuer: "Google",
    type: "Professional Certificate"
  },
  {
    title: "Cisco Ethical Hacker",
    issuer: "Cisco Networking Academy",
    type: "Professional Certificate"
  },
  {
    title: "Network Security and Support",
    issuer: "Industry Certification",
    type: "Professional Certificate"
  },
  {
    title: "Junior Cybersecurity Analyst",
    issuer: "Industry Certification",
    type: "Professional Certificate"
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-12 sm:py-16 md:py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Certifications
        </h2>
        <p className="text-slate-400 text-center mb-8 md:mb-12 text-base sm:text-lg">
          Global Industry Credentials
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-slate-700 shadow-2xl hover:border-cyan-600/50 transition-all">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="p-3 bg-cyan-600/20 rounded-lg flex-shrink-0">
                  <Award className="text-cyan-400" size={28} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-cyan-400 mb-1 text-sm sm:text-base">
                    {cert.issuer}
                  </p>
                  <div className="flex items-center gap-2 text-slate-400 text-xs sm:text-sm">
                    <CheckCircle size={16} className="flex-shrink-0" />
                    <span>{cert.type}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
