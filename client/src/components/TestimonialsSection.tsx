import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sophie Martin",
    role: "CEO, TechStart",
    content: "KMB Nexus a transformé notre vision en réalité. Leur expertise en développement et leur approche stratégique ont été déterminantes.",
    rating: 5,
  },
  {
    name: "Pierre Dubois",
    role: "Directeur Innovation, DataCorp",
    content: "Une équipe exceptionnelle qui comprend vraiment les enjeux du digital. Ils ont créé des connexions entre nos systèmes que nous pensions impossibles.",
    rating: 5,
  },
  {
    name: "Marie Laurent",
    role: "Fondatrice, ConnectHub",
    content: "Le professionnalisme et la créativité de KMB Nexus sont remarquables. Ils ont dépassé toutes nos attentes.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="w-full py-20 px-4 bg-navy-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #38BDF8 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-xl text-cyan-light">
            Témoignages de confiance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-cyan/20"
              data-testid={`testimonial-${i}`}
            >
              <Quote className="w-10 h-10 text-cyan mb-4" />
              <p className="text-white/90 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-2 mb-2">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-cyan text-xl">★</span>
                ))}
              </div>
              <div>
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-cyan-light text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
