import { Shield, Search, Lock, Layers } from 'lucide-react';

const projects = [
  {
    title: "Emergency Care – Secure Emergency Dispatch System",
    icon: Shield,
    description: "Designed and developed secure web-based ambulance dispatch platform for life-critical emergency response coordination",
    achievements: [
      "Implemented robust authentication and role-based access control (RBAC) system for multi-tier user management",
      "Eliminated SQL Injection vulnerabilities through parameterized queries and input validation",
      "Mitigated Cross-Site Scripting (XSS) attacks via context-aware output encoding and Content Security Policy",
      "Resolved session management vulnerabilities including session fixation and hijacking vectors",
      "Applied secure software architecture principles aligned with OWASP ASVS standards",
      "Focused on security resilience in life-critical systems where system failures directly impact patient outcomes"
    ],
    focus: "Security in Life-Critical Infrastructure"
  },
  {
    title: "SecureAudit – Advanced Web Application Security Assessment",
    icon: Search,
    description: "Comprehensive security assessment framework demonstrating vulnerability identification and remediation methodologies",
    achievements: [
      "Built intentionally vulnerable web application environment for controlled security testing",
      "Conducted systematic penetration testing using professional toolsets including Burp Suite and SQLmap",
      "Identified and documented SQL Injection, XSS, CSRF, authentication bypass, and session vulnerabilities",
      "Performed manual code review to identify logic flaws and business logic vulnerabilities",
      "Produced structured vulnerability assessment report aligned with OWASP Testing Guide methodology",
      "Developed remediation strategies with secure code examples and implementation guidelines"
    ],
    focus: "Vulnerability Research and Assessment"
  },
  {
    title: "VulnTrack – Authentication & Access Control Security Testing",
    icon: Lock,
    description: "Specialized security assessment focused on authentication mechanisms and authorization controls",
    achievements: [
      "Executed structured web application security assessment targeting authentication and access control",
      "Identified broken authentication patterns including weak password policies and credential storage issues",
      "Discovered horizontal and vertical privilege escalation vulnerabilities in authorization logic",
      "Assessed session management security including token generation, validation, and expiration",
      "Documented insecure direct object references (IDOR) and missing function-level access controls",
      "Provided comprehensive remediation strategies for secure authentication and authorization implementation"
    ],
    focus: "Identity and Access Management Security"
  },
  {
    title: "SmartTask – Role-Based Secure Task Management System",
    icon: Layers,
    description: "Enterprise-grade task management platform with emphasis on secure multi-tenant architecture",
    achievements: [
      "Developed web-based task management system with granular role-based authentication and authorization",
      "Implemented secure session handling with protection against session fixation and CSRF attacks",
      "Optimized database architecture for performance, data integrity, and secure data isolation",
      "Applied principle of least privilege across all system components and user interactions",
      "Designed secure API endpoints with proper input validation and output encoding",
      "Established comprehensive audit logging for security monitoring and compliance requirements"
    ],
    focus: "Secure Software Engineering"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Research & Projects
        </h2>
        <p className="text-slate-400 text-center mb-8 md:mb-12 text-base sm:text-lg">
          Technical Case Studies in Cybersecurity
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-slate-700 shadow-2xl hover:border-cyan-600/50 transition-all">
                <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
                  <div className="p-3 bg-cyan-600/20 rounded-lg flex-shrink-0">
                    <Icon className="text-cyan-400" size={28} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-cyan-400 font-semibold mb-3 text-sm uppercase tracking-wider">
                    Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {project.achievements.map((achievement, i) => (
                      <li key={i} className="text-slate-300 text-sm leading-relaxed pl-4 border-l-2 border-slate-700">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-slate-700">
                  <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                    Focus Area: {project.focus}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
