import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Backend Developer Intern & Employee",
      company: "Groot Technologies",
      location: "Ahmedabad, Gujarat",
      duration: "June 2025 – Present",
      responsibilities: [
        "Developed and maintained RESTful APIs using Node.js and Express.js to power various client applications.",
        "Integrated MongoDB and PostgreSQL databases, optimizing queries for high-performance data retrieval.",
        "Implemented robust JWT authentication, authorization, and Role-Based Access Control (RBAC) mechanisms.",
        "Worked on secure file upload functionalities using Multer and cloud storage integrations.",
        "Collaborated closely with frontend developers to integrate backend APIs with React.js interfaces seamlessly.",
        "Utilized version control (Git/GitHub) and API testing tools (Postman) in agile development cycles.",
        "Built real-time backend systems and optimized existing APIs for better throughput and reduced latency.",
        "Worked extensively with AI-assisted development tools to increase productivity and code quality."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-[#0a0a0a] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional <span className="text-primary">Experience</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800 transform md:-translate-x-1/2"></div>

          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`relative flex flex-col md:flex-row items-start mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-primary border-4 border-white dark:border-[#0a0a0a] transform -translate-x-1/2 mt-1.5 flex items-center justify-center z-10 shadow-md">
                <Briefcase className="w-3 h-3 text-white" />
              </div>

              {/* Content Card */}
              <div className={`ml-12 md:ml-0 md:w-1/2 p-4 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                <div className="glass-card p-6 md:p-8 relative hover:-translate-y-1 transition-transform duration-300">
                  {/* Pointer arrow */}
                  <div className={`hidden md:block absolute top-5 w-4 h-4 glass border-l border-b border-r-0 border-t-0 transform rotate-45 ${index % 2 === 0 ? '-left-2' : '-right-2 border-l-0 border-b-0 border-r border-t'}`}></div>
                  
                  <div className="flex flex-col gap-3 mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                    <h4 className="text-xl font-medium text-primary">{exp.company}</h4>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mt-2">
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>{exp.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Key Responsibilities:</h5>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <motion.li 
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + (idx * 0.1) }}
                          className="flex items-start gap-3 text-gray-600 dark:text-gray-400 text-sm md:text-base"
                        >
                          <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
