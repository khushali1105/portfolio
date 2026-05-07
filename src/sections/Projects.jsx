import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: "WhatsApp Real Estate AI Chatbot",
      category: "AI/Backend",
      description: "AI-powered WhatsApp chatbot for Dubai/Abu Dhabi real estate lead generation using NestJS, PostgreSQL, Gemini AI, and Gupshup API.",
      features: [
        "AI property matching using RAG",
        "Multilingual support & Live currency conversion",
        "Retry/fallback AI system",
        "State-based conversation engine"
      ],
      tech: ["NestJS", "PostgreSQL", "Gemini API", "React.js", "JWT", "WhatsApp API"],
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
      github: "#",
      live: "#"
    },
    {
      id: 2,
      title: "Task Management System",
      category: "Full Stack",
      description: "Comprehensive MERN stack application with admin/user dashboards, task assignment, and tracking capabilities.",
      features: [
        "Admin/User dashboards",
        "Task assignment and tracking",
        "Secure authentication system",
        "RESTful APIs"
      ],
      tech: ["Node.js", "Express.js", "MongoDB", "React.js", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=800",
      github: "#",
      live: "#"
    },
    {
      id: 3,
      title: "Real-Time Medical Store Prescription System",
      category: "Real-time",
      description: "Real-time system connecting users with nearby medical stores for prescription fulfillment.",
      features: [
        "Real-time prescription requests",
        "Nearby medical store finder",
        "Socket.IO integration for live updates",
        "Image upload system for prescriptions"
      ],
      tech: ["Node.js", "Express.js", "Socket.IO", "PostgreSQL", "Multer"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
      github: "#",
      live: "#"
    },
    {
      id: 4,
      title: "Shrim Seeds Backend",
      category: "Backend",
      description: "Robust backend system with advanced validations and hierarchical product catalog management.",
      features: [
        "Hierarchical product catalog",
        "JWT authentication & Single-session login",
        "Sequelize ORM integration",
        "Advanced data validations"
      ],
      tech: ["Node.js", "Express.js", "PostgreSQL", "Sequelize"],
      image: "https://images.unsplash.com/photo-1592991538534-00972b6f59b5?auto=format&fit=crop&q=80&w=800",
      github: "#",
      live: "#"
    },
    {
      id: 5,
      title: "Propvista Real Estate Platform",
      category: "Backend",
      description: "Extensive backend architecture supporting 13+ modules for a comprehensive real estate platform.",
      features: [
        "13+ distinct backend modules",
        "Refresh token authentication flow",
        "Secure PDF/image uploads",
        "Advanced search capabilities"
      ],
      tech: ["Node.js", "PostgreSQL", "JWT", "Nodemailer", "Multer"],
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
      github: "#",
      live: "#"
    },
    {
      id: 6,
      title: "Ecommerce Website",
      category: "Full Stack",
      description: "Django-based e-commerce platform featuring bulk order management and specialized portals.",
      features: [
        "Bulk order management",
        "Dedicated dealer portal",
        "Inventory management system",
        "Comprehensive admin panel"
      ],
      tech: ["Django", "Python", "HTML", "CSS", "JavaScript"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
      github: "#",
      live: "#"
    }
  ];

  const categories = ['All', ...new Set(projects.map(p => p.category))];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A showcase of my recent work, highlighting backend architecture, AI integrations, and full-stack capabilities.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === cat 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                  : 'glass text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="glass-card overflow-hidden group flex flex-col h-full"
              >
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10 mix-blend-overlay"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 z-20 flex gap-2">
                    <a href={project.github} className="p-2 glass rounded-full hover:bg-white dark:hover:bg-dark hover:text-primary transition-colors">
                      <FaGithub size={18} />
                    </a>
                    <a href={project.live} className="p-2 glass rounded-full hover:bg-white dark:hover:bg-dark hover:text-primary transition-colors">
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-grow flex flex-col">
                  <div className="text-xs font-bold text-primary mb-2 tracking-wider uppercase">{project.category}</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white line-clamp-2">{project.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-1">
                      <Code2 size={14} /> Key Features:
                    </h4>
                    <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1 pl-4 list-disc marker:text-primary">
                      {project.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="line-clamp-1">{feature}</li>
                      ))}
                      {project.features.length > 3 && <li>And more...</li>}
                    </ul>
                  </div>

                  <div className="mt-auto pt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <span 
                        key={idx} 
                        className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
