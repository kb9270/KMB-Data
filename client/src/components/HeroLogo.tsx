import { motion } from "framer-motion";

const logoAnimation = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0, transition: { duration: 1.4, ease: "easeOut" } }
};

export default function HeroLogo() {
  return (
    <motion.svg
      {...logoAnimation}
      width={68}
      height={68}
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      data-testid="logo-kmb-nexus"
    >
      <circle cx="34" cy="34" r="32" stroke="#2563EB" strokeWidth="4" />
      <circle cx="15" cy="14" r="9" stroke="#38BDF8" strokeWidth="3" />
      <circle cx="50" cy="52" r="6" stroke="#2563EB" strokeWidth="3" />
      <line x1="15" y1="14" x2="34" y2="34" stroke="#38BDF8" strokeWidth="2" />
      <line x1="34" y1="34" x2="50" y2="52" stroke="#2563EB" strokeWidth="2" />
      <text x="20" y="38" fontSize="16" fill="#2563EB" fontWeight="bold">KMB</text>
      <text x="20" y="54" fontSize="13" fill="#38BDF8" fontWeight="bold">NEXUS</text>
    </motion.svg>
  );
}
