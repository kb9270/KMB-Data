import AnimatedLogo from "./AnimatedLogo";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white py-12 px-4 border-t border-cyan/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <AnimatedLogo size={80} showText={true} animate={false} />
            <p className="text-cyan-light mt-6">
              Créer des connexions qui transforment les idées en succès digitaux.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-4 text-cyan">Liens rapides</h3>
            <ul className="space-y-2">
              {["Mission", "Services", "Processus", "Contact"].map((item) => (
                <li key={item}>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="text-cyan-light hover:text-cyan transition-colors"
                    onClick={() => {
                      const id = item.toLowerCase() === "processus" ? "services" : item.toLowerCase();
                      const element = document.getElementById(id);
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {item}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-4 text-cyan">Suivez-nous</h3>
            <div className="flex gap-4">
              {[
                { icon: Github, label: "Github" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Twitter, label: "Twitter" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href="#"
                  whileHover={{ scale: 1.2, y: -4 }}
                  className="w-10 h-10 bg-cyan/10 rounded-lg flex items-center justify-center hover:bg-cyan/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-cyan" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-cyan/20 pt-8 text-center">
          <p className="text-cyan-light" data-testid="text-copyright">
            © 2025 KMB Nexus. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
