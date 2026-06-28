import { motion } from 'framer-motion';

const certifications = [
  {
    title: 'Java Full Stack Developer',
    issuer: 'JSpiders Software Development & Training PVT LTD',
    description: '6-month intensive program covering Core Java, Advanced Java, Spring Boot, Hibernate, REST APIs, and React.js with hands-on project development.',
    badge: 'JS',
    color: '#ff2a2a',
  },
  {
    title: 'Data Science Internship',
    issuer: 'Pantech E Learning & Software Development Center',
    description: 'ML model implementation achieving 70% predictive accuracy. Covered Python, NumPy, Pandas, Matplotlib, Scikit-learn, and TensorFlow.',
    badge: 'DS',
    color: '#1a1a2e',
  },
  {
    title: 'Cloud Computing',
    issuer: 'Honeywell Certification',
    description: 'AWS services including EC2, S3, RDS, and Lambda. Cloud deployment strategies, version control, and infrastructure management.',
    badge: 'CC',
    color: '#0f4c75',
  },
  {
    title: 'Accenture Innovation Challenge 2023',
    issuer: 'Accenture',
    description: 'Technical problem-solving and innovation challenge. Applied creative thinking and collaborative engineering to solve real-world business problems.',
    badge: 'AI',
    color: '#6b21a8',
  },
  {
    title: 'Power BI Job Simulation',
    issuer: 'PWC Switzerland',
    description: 'Data visualization and Business Intelligence using Microsoft Power BI. Built dashboards, analyzed business metrics, and presented insights.',
    badge: 'BI',
    color: '#c2410c',
  },
  {
    title: 'Advanced Software Engineering',
    issuer: 'Walmart Global Tech',
    description: 'Software engineering best practices including system design, data structures, algorithms, and enterprise-level development workflows.',
    badge: 'SE',
    color: '#065f46',
  },
];

const experience = [
  {
    role: 'Junior Java Developer',
    company: 'Dexon Software Private Limited',
    duration: 'Jan 2026 – Apr 2026',
    location: 'Hyderabad',
    highlights: [
      'Built full-stack e-commerce app with Spring Boot & React.js (auth, catalog, orders)',
      'Designed RESTful APIs for seamless frontend-backend communication',
      'Built microservices-based backend with Spring Boot & Hibernate ORM',
      'Implemented responsive UI with HTML5, CSS3, Bootstrap & JavaScript',
      'Managed MySQL databases with schema design & query optimization',
      'Practiced Agile: sprint planning, daily stand-ups, iterative delivery',
    ],
  },
  {
    role: 'Data Science Intern',
    company: 'Pantech E Learning and Software Development Center',
    duration: 'Mar 2023',
    location: 'Remote',
    highlights: [
      'Hands-on proficiency in Python with NumPy, Pandas & Matplotlib',
      'Data preprocessing: missing data handling, feature engineering & normalization',
      'Implemented regression, classification & clustering models with 70% accuracy',
      'Applied statistical analysis to extract actionable business insights',
    ],
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="bg-white py-24 px-6 md:px-12 w-full relative overflow-hidden">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#ff2a2a] mb-4 bg-red-50 px-4 py-1.5 rounded-full border border-red-100">Credentials</span>
          <h2 className="text-4xl md:text-5xl font-black text-black leading-[1.1] tracking-tight">
            Experience & Certifications
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-black/40 mb-8">Work Experience</h3>
            <div className="flex flex-col gap-8">
              {experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative pl-6 border-l-2 border-[#ff2a2a]/20 hover:border-[#ff2a2a] transition-colors duration-300"
                >
                  <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-[#ff2a2a]" />
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="text-lg font-black text-black">{exp.role}</h4>
                      <p className="text-sm font-bold text-[#ff2a2a]">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-black/50">{exp.duration}</p>
                      <p className="text-xs text-black/40">{exp.location}</p>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-1.5 mt-3">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-black/60">
                        <span className="text-[#ff2a2a] mt-0.5 shrink-0">▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative pl-6 border-l-2 border-black/10"
              >
                <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-black/30" />
                <div className="mb-2">
                  <h4 className="text-lg font-black text-black">B.Tech — CS & Data Science</h4>
                  <p className="text-sm font-bold text-black/60">Narsimha Reddy Engineering College, JNTUH</p>
                </div>
                <p className="text-xs text-black/50">2021 – 2024 · Hyderabad, Telangana · CGPA: 7.6/10</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative pl-6 border-l-2 border-black/10"
              >
                <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-black/30" />
                <div className="mb-2">
                  <h4 className="text-lg font-black text-black">Diploma — Electronics & Communication</h4>
                  <p className="text-sm font-bold text-black/60">Government Polytechnic College, SBTET</p>
                </div>
                <p className="text-xs text-black/50">2018 – 2021 · Nandipet, Telangana · CGPA: 6.5/10</p>
              </motion.div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-black/40 mb-8">Certifications</h3>
            <div className="grid grid-cols-1 gap-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50 border border-black/5 hover:border-[#ff2a2a]/20 hover:shadow-md transition-all duration-300"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-black shrink-0"
                    style={{ backgroundColor: cert.color }}
                  >
                    {cert.badge}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-black text-black truncate">{cert.title}</h4>
                    <p className="text-xs font-semibold text-[#ff2a2a] mb-1">{cert.issuer}</p>
                    <p className="text-xs text-black/50 leading-relaxed">{cert.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
