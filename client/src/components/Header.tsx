import AnimatedLogo from "./AnimatedLogo";
import { motion } from "framer-motion";

export default function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto flex flex-row items-center px-6 md:px-12 py-4 justify-between">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <AnimatedLogo size={60} showText={false} animate={false} />
        </motion.div>
        <nav>
          <ul className="flex space-x-4 md:space-x-8 text-sm md:text-base font-semibold text-navy-900">
            <li>
              <motion.button
                onClick={() => scrollToSection('missions')}
                className="hover:text-cyan transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="link-mission"
              >
                Mission
              </motion.button>
            </li>
            <li>
              <motion.button
                onClick={() => scrollToSection('services')}
                className="hover:text-cyan transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="link-services"
              >
                Services
              </motion.button>
            </li>
            <li>
              <motion.button
                onClick={() => scrollToSection('contact')}
                className="bg-cyan hover:bg-cyan-light text-white px-4 py-2 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="link-contact"
              >
                Contact
              </motion.button>
            </li>
          </ul>
        </nav>
      </div>
    </motion.header>
  );
}
