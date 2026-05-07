import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            className="flex-1 space-y-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <motion.div 
                className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-medium text-sm mb-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                Available for opportunities
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                Hi, I'm <br />
                <span className="text-gradient">Khushali Prajapati</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-medium text-gray-600 dark:text-gray-300">
                Node.js Backend Developer <span className="text-primary">|</span> MERN Stack Developer
              </h2>
            </div>
            
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              Backend developer with hands-on experience building scalable APIs, real-time systems, AI-powered applications, and full-stack web platforms using Node.js, Express.js, MongoDB, PostgreSQL, React.js, and modern AI tools.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <Link 
                to="projects" 
                smooth={true} 
                duration={500}
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/25 hover:shadow-primary/40 cursor-pointer"
              >
                View Projects <ArrowRight size={18} />
              </Link>
              <a 
                href="/resume.pdf" 
                target="_blank" 
                className="w-full sm:w-auto px-8 py-3 rounded-full glass border border-gray-200 dark:border-gray-700 font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
              >
                Download Resume <Download size={18} />
              </a>
              <Link 
                to="contact" 
                smooth={true} 
                duration={500}
                className="w-full sm:w-auto p-3 rounded-full glass border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-all flex items-center justify-center cursor-pointer"
                title="Contact Me"
              >
                <Mail size={20} />
              </Link>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 w-full max-w-md hidden md:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-full aspect-square">
              {/* Decorative elements around the placeholder image */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border border-secondary/40 animate-[spin_15s_linear_infinite_reverse]"></div>
              <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-white/10 glass-card">
                <img 
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800" 
                  alt="Developer Illustration" 
                  className="w-full h-full object-cover opacity-80 mix-blend-overlay dark:mix-blend-normal"
                />
              </div>
              
              {/* Floating tech icons */}
              <motion.div 
                className="absolute top-10 right-0 w-12 h-12 glass rounded-xl flex items-center justify-center text-green-500 font-bold text-xl shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                Node
              </motion.div>
              <motion.div 
                className="absolute bottom-10 left-0 w-12 h-12 glass rounded-xl flex items-center justify-center text-blue-500 font-bold text-xl shadow-lg"
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                React
              </motion.div>
              <motion.div 
                className="absolute top-1/2 -right-6 w-12 h-12 glass rounded-xl flex items-center justify-center text-blue-400 font-bold text-xl shadow-lg"
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                DB
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
