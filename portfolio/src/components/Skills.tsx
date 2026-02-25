import { Shield, Terminal, Network, Code } from 'lucide-react';

const skillCategories = [
  {
    title: "Cybersecurity",
    icon: Shield,
    skills: [
      "Penetration Testing (Web, Network, System)",
      "OWASP Top 10 Mitigation",
      "Vulnerability Assessment & Reporting",
      "Post-Exploitation Analysis",
      "Secure Authentication & Access Control",
      "Security Documentation"
    ]
  },
  {
    title: "Tools & Frameworks",
    icon: Terminal,
    skills: [
      "Kali Linux",
      "Metasploit Framework",
      "Burp Suite",
      "Nmap",
      "Wireshark",
      "SQLmap",
      "Hydra"
    ]
  },
  {
    title: "Network Security",
    icon: Network,
    skills: [
      "pfSense",
      "Cisco Packet Tracer",
      "Active Directory",
      "Windows Server",
      "LAN/WAN Security"
    ]
  },
  {
    title: "Web Technologies",
    icon: Code,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Tailwind CSS",
      "React.js"
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Technical Competencies
        </h2>
        <p className="text-slate-400 text-center mb-8 md:mb-12 text-base sm:text-lg">
          Professional Capabilities and Technology Stack
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-slate-700 shadow-2xl hover:border-cyan-600/50 transition-all">
                <div className="flex items-center gap-3 mb-4 sm:mb-6">
                  <div className="p-2 bg-cyan-600/20 rounded-lg flex-shrink-0">
                    <Icon className="text-cyan-400" size={24} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  {category.skills.map((skill, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full flex-shrink-0"></div>
                      <span className="text-slate-300 text-sm leading-relaxed">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
