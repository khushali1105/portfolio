import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const Education = () => {
  const educationList = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Dr. Babasaheb Ambedkar Open University",
      period: "2024 – 2026",
      icon: <GraduationCap className="w-6 h-6" />,
      color: "from-primary to-purple-600"
    },
    {
      degree: "Node.js Backend Course",
      institution: "Weltec Institute",
      period: "2024 – 2025",
      icon: <Award className="w-6 h-6" />,
      color: "from-secondary to-blue-600"
    },
    {
      degree: "Bachelor of Computer Application (BCA)",
      institution: "Som-Lalit Institute of Computer Application",
      period: "2021 – 2024",
      icon: <BookOpen className="w-6 h-6" />,
      color: "from-green-500 to-emerald-600"
    }
  ];

  return (
    <section id="education" className="py-20 bg-white dark:bg-[#0a0a0a] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education & <span className="text-primary">Certifications</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {educationList.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card relative overflow-hidden group"
            >
              {/* Top Gradient Bar */}
              <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${item.color}`}></div>
              
              <div className="p-8">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${item.color} text-white shadow-lg transform group-hover:-translate-y-2 transition-transform duration-300`}>
                  {item.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.degree}</h3>
                <h4 className="text-md font-medium text-gray-600 dark:text-gray-300 mb-4">{item.institution}</h4>
                
                <div className="inline-block px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {item.period}
                </div>
              </div>
              
              {/* Hover Effect Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/10 dark:from-black/0 dark:to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
