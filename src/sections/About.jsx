import { motion } from 'framer-motion';
import { User, Code, Rocket, Building2 } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable and scalable code',
    },
    {
      icon: Rocket,
      title: 'Fast Learner',
      description: 'Quickly adapting to new technologies',
    },
    {
      icon: User,
      title: 'Team Player',
      description: 'Collaborative and communicative',
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Current Position Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-4 bg-gradient-to-r from-cyan-400/10 to-purple-600/10 border border-cyan-400/30 rounded-full"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
              </span>
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-gray-300">
                Currently at <span className="text-cyan-400 font-medium">Ukvalley Technologies</span>
              </span>
            </motion.div>

            <h3 className="text-2xl font-semibold mb-4 text-gray-200">
              React Developer Intern
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              I'm a React Developer Intern with hands-on experience building responsive, scalable, and production-ready web applications using React, Tailwind CSS, and modern frontend technologies. I have developed real-world projects including an e-commerce platform and turf booking application. I'm passionate about building modern web applications and growing as a MERN stack developer.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I enjoy turning complex problems into simple, beautiful, and intuitive solutions. My goal is to create applications that not only work flawlessly but also provide an exceptional user experience.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 bg-slate-700/50 rounded-lg border border-slate-600/50 hover:border-cyan-400/30 transition-colors"
              >
                <div className="p-3 bg-gradient-to-br from-cyan-400/20 to-purple-600/20 rounded-lg">
                  <item.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-200 mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;