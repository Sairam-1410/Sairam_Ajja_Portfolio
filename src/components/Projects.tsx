import { motion } from 'framer-motion';

const projects = [
  {
    number: '01',
    name: 'Restaurant Management System',
    subtitle: 'POS + Customer Website',
    description: 'A multi-role POS system (Customer, Staff, Admin) with session-based authentication, real-time kitchen order routing, and dual payment processing (cash & card). Includes full CRUD for menu items, staff accounts, reservations, and memberships alongside a customer-facing website with online booking and loyalty points tracking.',
    highlights: [
      'Multi-role session authentication (Customer, Staff, Admin)',
      'Real-time kitchen order routing with dual payment processing',
      'Sales analytics dashboard with charts & downloadable reports',
      'JWT-based auth & MVC modular architecture',
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'CRUD', 'RBAC', 'REST', 'Git'],
    github: 'https://github.com/Sairam-1410',
    live: null,
    color: 'from-red-600 to-red-800',
  },
  {
    number: '02',
    name: 'Job Recommendation System',
    subtitle: 'Machine Learning',
    description: 'An advanced ML-based job recommendation system achieving 85–95% accuracy using Logistic Regression, Random Forest, and SVM algorithms. Features comprehensive data preprocessing, bias mitigation, and a Flask-based web interface for real-time personalized job recommendations with interactive visualizations.',
    highlights: [
      '85–95% accuracy with Logistic Regression, Random Forest & SVM',
      'Bias mitigation & data sparsity optimization',
      'Real-time recommendations via Flask web interface',
      'Interactive Matplotlib visualizations for insights',
    ],
    tech: ['Python', 'Scikit-learn', 'Flask', 'NumPy', 'Pandas', 'Matplotlib', 'Git'],
    github: 'https://github.com/Sairam-1410',
    live: null,
    color: 'from-gray-800 to-black',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-[#0a0a0a] py-24 px-6 md:px-12 w-full relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#ff2a2a] mb-4">Featured Work</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
            Selected Projects
          </h2>
          <p className="mt-4 text-white/50 text-base font-medium max-w-lg">
            Real-world applications built with modern technologies and best practices.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-[#ff2a2a]/30 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(255,42,42,0.1)]"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${project.color}`} />
              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-black text-[#ff2a2a]/60 tracking-widest uppercase">{project.number}</span>
                      <span className="text-xs font-medium text-white/30 bg-white/5 px-3 py-1 rounded-full border border-white/10">{project.subtitle}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-white mb-4 group-hover:text-[#ff2a2a] transition-colors duration-300">{project.name}</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-2xl">{project.description}</p>

                    <ul className="flex flex-col gap-2 mb-6">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                          <span className="text-[#ff2a2a] mt-0.5 shrink-0">▸</span>
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, i) => (
                        <span key={i} className="text-xs font-semibold text-white/60 bg-white/5 border border-white/10 px-3 py-1 rounded-full hover:border-[#ff2a2a]/30 hover:text-white transition-all duration-200">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex md:flex-col gap-3 shrink-0">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-white text-sm font-bold hover:bg-white hover:text-black transition-all duration-300"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                      View Code
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff2a2a] text-white text-sm font-bold hover:bg-red-600 transition-all duration-300">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/Sairam-1410"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-bold hover:bg-white hover:text-black transition-all duration-300 group"
          >
            View All Projects on GitHub
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
