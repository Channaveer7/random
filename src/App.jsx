// src/App.jsx
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope, FaGraduationCap, FaBriefcase, FaFolderOpen, FaCertificate, FaTools, FaAtom, FaCodeBranch, FaLaptopCode, FaMoon, FaSun, FaUser, FaRocket, FaBars, FaTimes } from 'react-icons/fa'
import { SiMongodb, SiPython, SiJavascript, SiReact, SiNodedotjs, SiExpress, SiGithub, SiLangchain, SiCplusplus, SiHtml5, SiCss3 } from 'react-icons/si'
import { Link as ScrollLink } from 'react-scroll'
import profileData from './data/profile.json'

const iconMap = {
  'C++': <SiCplusplus className="text-blue-500" />, 
  'JavaScript': <SiJavascript className="text-yellow-500" />, 
  'Python': <SiPython className="text-green-500" />, 
  'HTML': <SiHtml5 className="text-orange-500" />, 
  'CSS': <SiCss3 className="text-blue-400" />, 
  'React.js': <SiReact className="text-cyan-500" />, 
  'React': <SiReact className="text-cyan-500" />, 
  'Node.js': <SiNodedotjs className="text-green-600" />, 
  'Express.js': <SiExpress className="text-gray-600" />, 
  'MongoDB': <SiMongodb className="text-green-700" />, 
  'LangChain': <SiLangchain className="text-red-400" />, 
  'Git': <FaCodeBranch className="text-red-500" />, 
  'GitHub': <SiGithub className="text-purple-500" />
};

const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }

function SectionHeader({ icon, title, id }) {
  return (
    <motion.h2 
      id={id} 
      className="flex items-center gap-3 text-2xl md:text-3xl font-bold mb-8 tracking-tight"
      initial={{opacity:0, y:30}} 
      whileInView={{opacity:1, y:0}} 
      transition={{duration:0.5}} 
      viewport={{ once:true }}
    >
      <span className="text-primary-color p-2 rounded-lg border border-primary-color/20">
        {icon}
      </span>
      <span className="text-primary-color">
        {title}
      </span>
    </motion.h2>
  )
}

function Education({ education }) {
  return (
    <section className="mb-16" id="education">
      <SectionHeader icon={<FaGraduationCap />} title="Education" id="nav-education" />
      <div className="space-y-6">
        {education.map((ed, idx) => (
          <motion.div 
            key={idx} 
            className="bg-card border border-card rounded-xl p-6 hover-lift hover:border-primary-color/50 transition-all"
            variants={fadeInUp} 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once:true }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <span className="font-bold text-custom-primary text-lg">{ed.institution}</span>
                <span className="ml-2 text-custom-secondary">- {ed.degree}</span>
              </div>
              <div className="text-primary-color text-sm font-mono bg-custom-accent px-3 py-1 rounded-full">
                {ed.period}
              </div>
            </div>
            <div className="text-primary-color font-semibold text-sm">CGPA: {ed.cgpa}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Experience({ experience }) {
  return (
    <section className="mb-16" id="experience">
      <SectionHeader icon={<FaBriefcase />} title="Experience" id="nav-experience" />
      <div className="space-y-8">
        {experience.map((exp, idx) => (
          <motion.div 
            key={idx} 
            className="bg-card border border-card rounded-xl p-6 hover-lift hover:border-primary-color/50 transition-all"
            variants={fadeInUp} 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once:true }}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
              <div>
                <span className="font-bold text-custom-primary text-lg">{exp.organization}</span>
                <span className="ml-2 text-custom-secondary text-lg">- {exp.title}</span>
                <span className="block text-custom-secondary text-sm mt-1">{exp.location}</span>
              </div>
              <div className="text-primary-color text-sm font-mono bg-custom-accent px-3 py-1 rounded-full">
                {exp.period}
              </div>
            </div>
            <ul className="space-y-3">
              {exp.details.map((det,i) => (
                <li key={i} className="flex items-start gap-3 text-custom-secondary">
                  <span className="text-primary-color mt-1.5 flex-shrink-0">▸</span>
                  <span>{det}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Projects({ projects }) {
  return (
    <section className="mb-16" id="projects">
      <SectionHeader icon={<FaFolderOpen />} title="Projects" id="nav-projects" />
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((prj, idx) => (
          <motion.a 
            href={prj.github} 
            key={idx} 
            target="_blank" 
            rel="noopener noreferrer" 
            variants={fadeInUp} 
            initial="hidden" 
            whileInView="visible" 
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ type:'spring', stiffness: 300 }}
            viewport={{ once:true }} 
            className="block bg-card border border-card rounded-xl p-6 group hover:border-primary-color hover:shadow-xl transition-all duration-300 hover-lift"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary-color group-hover:scale-110 transition-transform">
                <FaLaptopCode className="text-xl text-white" />
              </div>
              <span className="text-lg font-bold text-custom-primary group-hover:text-primary-color transition-colors">
                {prj.name}
              </span>
              <span className="ml-auto text-xs text-primary-color bg-custom-accent px-2 py-1 rounded-full font-mono">
                {prj.date}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {prj.technologies.map((tech, i) => (
                <span 
                  key={i} 
                  className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-custom-accent border border-custom text-custom-secondary hover:bg-primary-color hover:text-white transition-all duration-300"
                  title={tech}
                >
                  {iconMap[tech] || <FaTools className="text-gray-500" />}
                  {tech}
                </span>
              ))}
            </div>
            
            <ul className="space-y-2 mb-4">
              {prj.details.map((det,i) => (
                <li key={i} className="flex items-start gap-2 text-custom-secondary text-sm">
                  <span className="text-primary-color mt-1 flex-shrink-0">•</span>
                  <span>{det}</span>
                </li>
              ))}
            </ul>
            
            <div className="flex items-center gap-2 text-primary-color font-semibold text-sm group-hover:gap-3 transition-all">
              <span>View on GitHub</span>
              <FaRocket className="group-hover:animate-bounce" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

function Skills({ skills }) {
  return (
    <section className="mb-16" id="skills">
      <SectionHeader icon={<FaTools />} title="Technical Skills" id="nav-skills" />
      <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {[...skills.languages, ...skills.technologies, ...skills.tools].map((skill, idx) => (
          <motion.div 
            key={idx} 
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card border border-card hover:border-primary-color cursor-pointer transition-all group hover-lift"
            title={skill} 
            initial={{ opacity:0, y:16 }} 
            whileInView={{ opacity:1, y:0 }} 
            viewport={{ once:true }} 
            whileHover={{ scale:1.05 }}
          >
            <span className="text-xl group-hover:scale-110 transition-transform duration-300">
              {iconMap[skill] || <FaAtom className="text-primary-color" />}
            </span>
            <span className="text-sm font-semibold text-custom-primary group-hover:text-primary-color transition-colors">
              {skill}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Certifications({ certifications }) {
  return (
    <section id="certifications" className="mb-16">
      <SectionHeader icon={<FaCertificate />} title="Certifications" id="nav-certifications" />
      <div className="grid md:grid-cols-2 gap-4">
        {certifications.map((cert, idx) => (
          <motion.div 
            key={idx} 
            className="bg-card border border-card rounded-xl p-5 flex flex-col hover:border-primary-color hover-lift transition-all group"
            initial={{ opacity:0, y:18 }} 
            whileInView={{ opacity:1, y:0 }} 
            transition={{ duration:0.5 }} 
            viewport={{ once:true }}
          >
            <div className="flex items-start gap-3 mb-2">
              <FaCertificate className="text-primary-color mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <div className="flex-1">
                <span className="font-bold text-custom-primary group-hover:text-primary-color transition-colors">
                  {cert.title}
                </span>
                <span className="block text-custom-secondary text-sm mt-1">{cert.issuer}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Navbar({ onToggleTheme, theme, onToggleSidebar }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-custom nav-bg backdrop-blur-lg py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6">
        {/* Name on left */}
        <span className="text-xl md:text-2xl font-bold text-custom-primary">
          Channaveerappa
        </span>

        {/* Right side - Icons only */}
        <div className="flex items-center space-x-3 md:space-x-4">
          {/* Social Icons */}
          <a 
            href={`mailto:${profileData.contact.email}`} 
            aria-label="Email" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2 rounded-lg text-custom-secondary hover:text-primary-color hover:bg-custom-accent transition-all duration-300"
          >
            <FaEnvelope size={18} />
          </a>
          <a 
            href={profileData.contact.linkedin} 
            aria-label="LinkedIn" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2 rounded-lg text-custom-secondary hover:text-primary-color hover:bg-custom-accent transition-all duration-300"
          >
            <FaLinkedin size={18} />
          </a>
          <a 
            href={profileData.contact.github} 
            aria-label="GitHub" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2 rounded-lg text-custom-secondary hover:text-primary-color hover:bg-custom-accent transition-all duration-300"
          >
            <FaGithub size={18} />
          </a>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg text-custom-secondary hover:text-primary-color hover:bg-custom-accent transition-all duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? 
              <FaSun size={18} /> : 
              <FaMoon size={18} />
            }
          </button>

          {/* Mobile Sidebar Toggle */}
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg text-custom-secondary hover:text-primary-color hover:bg-custom-accent transition-all duration-300"
            aria-label="Toggle sidebar"
          >
            <FaBars size={18} />
          </button>
        </div>
      </div>
    </nav>
  )
}

function Sidebar({ isOpen, onClose }) {
  const sections = [
    { id: 'education', label: 'Education', icon: <FaGraduationCap /> },
    { id: 'experience', label: 'Experience', icon: <FaBriefcase /> },
    { id: 'projects', label: 'Projects', icon: <FaFolderOpen /> },
    { id: 'skills', label: 'Skills', icon: <FaTools /> },
    { id: 'certifications', label: 'Certifications', icon: <FaCertificate /> },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div 
        className="hidden lg:block fixed left-0 top-0 h-full w-64 z-40 bg-card border-r border-custom"
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="p-6 h-full flex flex-col">
          <h3 className="text-lg font-bold text-custom-primary mb-8">Navigation</h3>
          <nav className="space-y-2 flex-1">
            {sections.map(sec => (
              <ScrollLink
                key={sec.id}
                to={sec.id}
                smooth={true}
                offset={-100}
                duration={400}
                spy={true}
                activeClass="text-primary-color bg-custom-accent border-primary-color"
                className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-custom-secondary hover:text-primary-color hover:bg-custom-accent transition-all duration-300 cursor-pointer border border-transparent"
              >
                <span className="text-primary-color">{sec.icon}</span>
                <span>{sec.label}</span>
              </ScrollLink>
            ))}
          </nav>
        </div>
      </motion.div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50"
              onClick={onClose}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 30 }}
              className="lg:hidden fixed left-0 top-0 h-full w-80 max-w-[85vw] z-50 bg-card border-r border-custom shadow-xl"
            >
              <div className="p-6 h-full flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-bold text-custom-primary">Navigation</h3>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-lg text-custom-secondary hover:text-primary-color hover:bg-custom-accent transition-all duration-300"
                  >
                    <FaTimes size={18} />
                  </button>
                </div>
                <nav className="space-y-2 flex-1">
                  {sections.map(sec => (
                    <ScrollLink
                      key={sec.id}
                      to={sec.id}
                      smooth={true}
                      offset={-100}
                      duration={400}
                      spy={true}
                      activeClass="text-primary-color bg-custom-accent border-primary-color"
                      className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-custom-secondary hover:text-primary-color hover:bg-custom-accent transition-all duration-300 cursor-pointer border border-transparent"
                      onClick={onClose}
                    >
                      <span className="text-primary-color">{sec.icon}</span>
                      <span>{sec.label}</span>
                    </ScrollLink>
                  ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.setAttribute('data-theme', 'dark');
    } else {
      html.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen font-[Inter,Manrope,Poppins,sans-serif] bg-custom-primary text-custom-primary transition-colors duration-300">
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      
      <Navbar 
        onToggleTheme={toggleTheme} 
        theme={theme} 
        onToggleSidebar={toggleSidebar}
      />
      
      <main className="lg:ml-64 max-w-6xl mx-auto px-4 md:px-6 pt-8 pb-24">
        <motion.section
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: { opacity:0, y:40 }, visible: { opacity:1, y:0 } }}
          transition={{ duration:0.8 }}
          className="mb-16"
        >
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 text-custom-primary">
              {profileData.name}
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-custom-secondary leading-relaxed max-w-3xl mx-auto lg:mx-0">
              {profileData.summary}
            </p>
            <div className="flex flex-wrap gap-3 mt-6 justify-center lg:justify-start">
              <span className="px-4 py-2 rounded-full bg-primary-color/10 text-primary-color font-semibold text-sm border border-primary-color/20">
                Full Stack Developer
              </span>
              <span className="px-4 py-2 rounded-full bg-primary-color/10 text-primary-color font-semibold text-sm border border-primary-color/20">
                AI Enthusiast
              </span>
              <span className="px-4 py-2 rounded-full bg-primary-color/10 text-primary-color font-semibold text-sm border border-primary-color/20">
                Problem Solver
              </span>
            </div>
          </div>
        </motion.section>

        <Education education={profileData.education} />
        <Experience experience={profileData.experience} />
        <Projects projects={profileData.projects} />
        <Skills skills={profileData.skills} />
        <Certifications certifications={profileData.certifications} />
      </main>

      <footer className="py-12 border-t border-custom bg-custom-secondary lg:ml-64">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <h4 className="font-bold text-custom-primary mb-6 text-xl">Let's Connect</h4>
            <p className="text-custom-secondary mb-6 leading-relaxed max-w-2xl mx-auto">
              Ready to bring your ideas to life? Let's discuss how we can work together to create something extraordinary.
            </p>
            
            <div className="flex justify-center items-center gap-6 mb-6">
              <a 
                href={`mailto:${profileData.contact.email}`}
                className="p-4 rounded-full bg-custom-primary border border-custom hover:border-primary-color hover:bg-primary-color hover:text-white transition-all duration-300 group"
                title="Send Email"
              >
                <FaEnvelope className="text-primary-color group-hover:text-white transition-colors" size={20} />
              </a>
              <a 
                href={profileData.contact.linkedin}
                className="p-4 rounded-full bg-custom-primary border border-custom hover:border-primary-color hover:bg-primary-color hover:text-white transition-all duration-300 group"
                title="LinkedIn Profile"
              >
                <FaLinkedin className="text-primary-color group-hover:text-white transition-colors" size={20} />
              </a>
              <a 
                href={profileData.contact.github}
                className="p-4 rounded-full bg-custom-primary border border-custom hover:border-primary-color hover:bg-primary-color hover:text-white transition-all duration-300 group"
                title="GitHub Profile"
              >
                <FaGithub className="text-primary-color group-hover:text-white transition-colors" size={20} />
              </a>
            </div>
            
            <div className="text-center">
              <a
                href={`mailto:${profileData.contact.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-color text-white font-semibold hover:bg-primary-color/90 transition-all duration-300 hover-lift text-base"
              >
                <FaEnvelope size={16} />
                Get In Touch
              </a>
              <p className="text-custom-secondary text-sm mt-3">
                {profileData.contact.email}
              </p>
            </div>
          </div>

          <div className="border-t border-custom pt-6 mt-8 text-center">
            <div className="text-custom-secondary text-sm">
              &copy; {new Date().getFullYear()} {profileData.name} • Crafted with passion and React
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}