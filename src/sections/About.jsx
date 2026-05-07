import React from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Zap, Cpu } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <Terminal className="w-6 h-6 text-primary" />,
      title: 'Backend Architecture',
      desc: 'Passionate about designing robust APIs, database schemas, and scalable systems that handle complex business logic.'
    },
    {
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      title: 'Real-time Applications',
      desc: 'Experienced in building event-driven, real-time systems using tools like Socket.IO for seamless data flow.'
    },
    {
      icon: <Cpu className="w-6 h-6 text-green-500" />,
      title: 'AI Integration',
      desc: 'Quick learner adapting to modern AI tools like Cursor, Claude, and integrating Gemini API into applications.'
    },
    {
      icon: <Code className="w-6 h-6 text-blue-500" />,
      title: 'Full-Stack Mindset',
      desc: 'While focusing on the backend, I understand frontend integration to deliver complete, functional platforms.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="text-primary">Me</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div 
            className="flex-1 space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold">Transforming Ideas into <span className="text-primary">Scalable Backend Systems</span></h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                I am a BCA graduate currently pursuing my MCA, with a strong foundation in computer science and practical experience in modern software development.
              </p>
              <p>
                Currently working at <strong className="text-gray-900 dark:text-gray-200">Groot Technologies</strong>, I have gained hands-on experience building real-world backend systems. My expertise lies in designing robust APIs, integrating databases (MongoDB, PostgreSQL), and implementing secure authentication mechanisms.
              </p>
              <p>
                I pride myself on being a quick learner who actively adapts to the ever-evolving tech landscape. I leverage modern AI development tools like Cursor, Claude, ChatGPT, and Antigravity to accelerate development and deliver high-quality code.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="glass p-4 rounded-xl border border-gray-200 dark:border-gray-800">
                <div className="text-3xl font-bold text-primary mb-1">10+</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Projects Completed</div>
              </div>
              <div className="glass p-4 rounded-xl border border-gray-200 dark:border-gray-800">
                <div className="text-3xl font-bold text-secondary mb-1">8+</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Months Experience</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {cards.map((card, index) => (
              <motion.div 
                key={index}
                className="glass-card p-6 flex flex-col gap-4 h-full"
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  {card.icon}
                </div>
                <h4 className="font-semibold text-lg">{card.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 flex-grow">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
