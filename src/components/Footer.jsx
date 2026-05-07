import React from 'react';
import { Mail, Heart } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#0a0a0a] border-t border-gray-200 dark:border-gray-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="hero" smooth={true} duration={500} className="cursor-pointer inline-block mb-4">
              <span className="font-bold text-2xl tracking-tight">
                Khushali<span className="text-primary">.dev</span>
              </span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm mt-2">
              Backend developer focused on building scalable, robust, and elegant solutions with modern technologies.
            </p>
          </div>
          
          <div className="col-span-1 flex flex-col space-y-2">
            <h3 className="font-semibold text-lg mb-2">Quick Links</h3>
            {['About', 'Projects', 'Experience', 'Skills'].map((item) => (
              <Link 
                key={item} 
                to={item.toLowerCase()} 
                smooth={true} 
                duration={500} 
                className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors cursor-pointer w-fit"
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="col-span-1 flex flex-col space-y-4">
            <h3 className="font-semibold text-lg mb-2">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://github.com/khushaliPrajapti" target="_blank" rel="noreferrer" className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-primary hover:text-white dark:hover:bg-primary transition-all">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/khushali-prajapati-6b724b248/" target="_blank" rel="noreferrer" className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-primary hover:text-white dark:hover:bg-primary transition-all">
                <FaLinkedin size={20} />
              </a>
              <a href="mailto:khushaliprajapati1105@gmail.com" className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-primary hover:text-white dark:hover:bg-primary transition-all">
                <Mail size={20} />
              </a>
            </div>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Ahmedabad, Gujarat, India</p>
          </div>
        </div>
        
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 dark:text-gray-400 text-sm">
          <p>© {currentYear} Khushali Prajapati. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-4 md:mt-0">
            Made with <Heart size={14} className="text-red-500 fill-current" /> using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
