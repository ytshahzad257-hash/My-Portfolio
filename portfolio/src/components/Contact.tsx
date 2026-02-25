import { Mail, Phone, Linkedin, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Contact
        </h2>
        <p className="text-slate-400 text-center mb-8 md:mb-12 text-base sm:text-lg">
          Open to International Opportunities
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-slate-700 shadow-2xl mb-6">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
                Get in Touch
              </h3>

              <div className="space-y-4">
                <a href="mailto:studyofficial257@gmail.com" className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-lg hover:bg-slate-900 transition-colors group">
                  <div className="p-2 bg-cyan-600/20 rounded-lg group-hover:bg-cyan-600/30 transition-colors">
                    <Mail className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Email</p>
                    <p className="text-white text-sm sm:text-base break-all">studyofficial257@gmail.com</p>
                  </div>
                </a>

                <a href="tel:+923188149647" className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-lg hover:bg-slate-900 transition-colors group">
                  <div className="p-2 bg-cyan-600/20 rounded-lg group-hover:bg-cyan-600/30 transition-colors">
                    <Phone className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Phone</p>
                    <p className="text-white text-sm sm:text-base">+92 318 8149647</p>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/muhammad-shahzad-585b90343" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-lg hover:bg-slate-900 transition-colors group">
                  <div className="p-2 bg-cyan-600/20 rounded-lg group-hover:bg-cyan-600/30 transition-colors">
                    <Linkedin className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">LinkedIn</p>
                    <p className="text-white text-xs sm:text-sm break-all">linkedin.com/in/muhammad-shahzad-585b90343</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-lg">
                  <div className="p-2 bg-cyan-600/20 rounded-lg">
                    <MapPin className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Location</p>
                    <p className="text-white text-sm sm:text-base">Islamabad, Pakistan</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-linear-to-br from-cyan-600/20 to-blue-600/20 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-cyan-600/30">
              <p className="text-slate-200 leading-relaxed text-center text-sm sm:text-base">
                <span className="font-semibold text-cyan-400">Open to:</span> International cybersecurity roles,
                research collaborations, and graduate research opportunities in advanced cybersecurity systems
              </p>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-slate-700 shadow-2xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-slate-300 mb-2 text-sm">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-600 transition-colors text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-slate-300 mb-2 text-sm">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-600 transition-colors text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-slate-300 mb-2 text-sm">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-600 transition-colors text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-slate-300 mb-2 text-sm">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-600 transition-colors resize-none text-sm sm:text-base"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 sm:px-8 py-3 sm:py-4 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg shadow-cyan-600/50 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <Send size={18} className="sm:w-5 sm:h-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
