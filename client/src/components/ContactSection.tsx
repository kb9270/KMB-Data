import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message envoyé ! (Simulation)");
  };

  return (
    <section id="contact" className="w-full mt-20 px-4 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-blue-100 rounded-xl shadow-lg p-8 mb-12 w-full max-w-md"
        data-testid="card-contact"
      >
        <h2 className="text-2xl font-bold text-blue-900 mb-4" data-testid="text-contact-title">
          Contact
        </h2>
        <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
          <input
            className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Votre nom"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            data-testid="input-name"
          />
          <input
            className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="email"
            placeholder="Votre email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            data-testid="input-email"
          />
          <textarea
            className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Message..."
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            data-testid="input-message"
          />
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="bg-blue-600 text-white py-2 px-4 rounded shadow font-bold hover:bg-blue-700 transition-colors"
            type="submit"
            data-testid="button-submit"
          >
            Envoyer
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
}
