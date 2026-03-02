import { motion } from 'framer-motion';
import { ExternalLink, ShoppingCart, Calendar } from 'lucide-react';

const projects = [
  {
    title: 'Veggie Mart',
    description: 'A fully functional grocery e-commerce website with a modern UI. Features include product filtering, shopping cart functionality, and a fully responsive design for seamless shopping experience.',
    image: '/projects/veggie-mart.png',
    tech: ['React', 'Vite', 'Tailwind CSS'],
    features: ['Product Filtering', 'Shopping Cart', 'Responsive UI'],
    liveLink: 'https://veggie-mart-two.vercel.app/',
    icon: ShoppingCart,
    color: 'from-green-400 to-emerald-600',
  },
  {
    title: 'Turf Booking App',
    description: 'A comprehensive turf booking platform that allows users to book sports turfs. Features include booking management, interactive dashboards, and slot selection for easy scheduling.',
    image: '/projects/turf-booking.png',
    tech: ['React', 'Bootstrap'],
    features: ['Booking System', 'User Dashboard', 'Slot Selection'],
    liveLink: 'https://turf-book-wfyq.vercel.app/',
    icon: Calendar,
    color: 'from-blue-400 to-indigo-600',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in building modern web applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-slate-800 rounded-xl overflow-hidden border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-400/5"
            >
              {/* Project Screenshot */}
              <div className="h-48 relative overflow-hidden group/img">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className={`hidden absolute inset-0 bg-gradient-to-br ${project.color} items-center justify-center`}>
                  <project.icon className="w-20 h-20 text-white/80" />
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4">
                  <motion.a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ExternalLink className="w-5 h-5 text-white" />
                  </motion.a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-slate-700 text-gray-300 rounded-full border border-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-300">Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 text-xs bg-cyan-400/10 text-cyan-400 rounded border border-cyan-400/20"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Project Button */}
                <motion.a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full flex items-center justify-center gap-2 py-2 bg-slate-700 hover:bg-slate-600 text-gray-300 rounded-lg transition-colors text-sm font-medium"
                  whileHover={{ y: -2 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  View Live Project
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;