import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building2 } from 'lucide-react';

const experiences = [
  {
    title: 'React Developer Intern',
    company: 'Ukvalley Technologies',
    period: 'Nov 2025 - Present',
    description: 'Building modern web applications and landing pages for clients across India and internationally using React and modern frontend technologies.',
    responsibilities: [
      'Developed responsive landing pages and websites for domestic and international clients',
      'Created reusable React components for efficient and scalable development',
      'Implemented modern UI/UX designs with Tailwind CSS',
      'Collaborated with cross-functional teams on client projects',
    ],
    color: 'from-cyan-400 to-blue-500',
    current: true,
  },
  {
    title: 'Developer Intern',
    company: 'Infinity Techno Solutions',
    period: 'Jul 2025 - Oct 2025',
    description: 'Developed a comprehensive turf booking application with interactive features and user-friendly interface.',
    responsibilities: [
      'Built complete turf booking application from scratch using React',
      'Created interactive dashboards for booking management',
      'Designed and implemented booking UI with slot selection',
      'Ensured responsive design across all devices',
    ],
    color: 'from-purple-400 to-pink-500',
    current: false,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            My professional journey and the valuable experience I've gained along the way
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-cyan-400 to-purple-600" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-slate-900 border-2 border-cyan-400 rounded-full z-10" />

                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'} pl-8 md:pl-0`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-cyan-400/30 transition-all"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${exp.color}`}>
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-100">{exp.title}</h3>
                        <div className="flex items-center gap-2 text-gray-400 text-sm mt-1">
                          <Building2 className="w-4 h-4" />
                          <span>{exp.company}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-cyan-400 text-sm mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                      {exp.current && (
                        <span className="relative flex h-2 w-2 ml-1">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                        </span>
                      )}
                    </div>

                    <p className="text-gray-400 text-sm mb-4">{exp.description}</p>

                    <ul className="space-y-2">
                      {exp.responsibilities.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;