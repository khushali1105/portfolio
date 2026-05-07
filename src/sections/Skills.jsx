import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend',
      color: 'from-green-400 to-emerald-600',
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express.js', level: 95 },
        { name: 'NestJS', level: 75 },
        { name: 'Python', level: 70 },
        { name: 'Django', level: 65 },
      ]
    },
    {
      title: 'Databases',
      color: 'from-blue-400 to-indigo-600',
      skills: [
        { name: 'PostgreSQL', level: 85 },
        { name: 'MongoDB', level: 90 },
        { name: 'MySQL', level: 80 },
      ]
    },
    {
      title: 'Frontend',
      color: 'from-cyan-400 to-blue-500',
      skills: [
        { name: 'React.js', level: 85 },
        { name: 'JavaScript', level: 90 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Bootstrap', level: 85 },
      ]
    },
    {
      title: 'Tools & AI',
      color: 'from-purple-400 to-pink-600',
      skills: [
        { name: 'Git/GitHub', level: 85 },
        { name: 'Postman', level: 90 },
        { name: 'Socket.IO', level: 80 },
        { name: 'JWT/Multer', level: 95 },
        { name: 'Sequelize ORM', level: 85 },
        { name: 'Cursor/Claude', level: 90 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-primary">Skills</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise, from backend architecture to frontend design and AI integration.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass-card p-6 border-t-4"
              style={{ borderTopColor: 'transparent' }}
            >
              {/* Category Header */}
              <div className="mb-6 relative">
                <div className={`absolute -top-6 -left-6 w-full h-1 bg-gradient-to-r ${category.color} rounded-tl-xl`}></div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-5">
                {category.skills.map((skill, index) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 relative overflow-hidden">
                      <motion.div
                        className={`absolute top-0 left-0 h-full rounded-full bg-gradient-to-r ${category.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                      />
                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse"></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
