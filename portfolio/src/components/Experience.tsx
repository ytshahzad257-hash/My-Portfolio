import { Briefcase, CheckCircle } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-16 md:py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 md:mb-12 text-center">
          Professional Experience
        </h2>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 md:p-12 border border-slate-700 shadow-2xl max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
            <div className="p-3 bg-cyan-600/20 rounded-lg flex-shrink-0">
              <Briefcase className="text-cyan-400" size={32} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                Junior Cybersecurity Analyst
              </h3>
              <p className="text-cyan-400 text-base sm:text-lg mb-2">
                Dev K System Software House
              </p>
              <p className="text-slate-400 text-sm sm:text-base mb-6">
                July 2023 – Present | Pakistan
              </p>
            </div>
          </div>

          <div className="space-y-4 sm:pl-16">
            <div className="flex items-start gap-3">
              <CheckCircle className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Conducted comprehensive web application penetration testing using industry-standard methodologies,
                identifying critical vulnerabilities across production and pre-production environments
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Identified and provided detailed remediation strategies for OWASP Top 10 vulnerabilities including
                SQL Injection, Cross-Site Scripting (XSS), broken authentication, and insecure access controls
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Performed systematic vulnerability scanning and controlled exploitation simulations to validate
                security posture and assess potential attack vectors
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Produced professional technical security assessment reports with executive summaries, detailed findings,
                risk classifications, and prioritized remediation recommendations for stakeholders
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Supported enterprise security infrastructure including firewall configuration, Active Directory security
                hardening, and network segmentation strategies
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Assisted in secure deployment of web applications by implementing security best practices,
                secure configuration management, and continuous security monitoring
              </p>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-slate-700">
            <p className="text-slate-400 italic text-sm sm:text-base">
              <span className="text-cyan-400 font-semibold">Impact:</span> Contributed to significant improvement in
              organizational security posture through proactive vulnerability identification, systematic remediation tracking,
              and security-first development practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
