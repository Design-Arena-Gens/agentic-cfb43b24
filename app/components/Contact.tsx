'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formState);
  };

  return (
    <section id="contact" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl font-bold mb-6">
            Lassen Sie uns <span className="gradient-text">loslegen</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Bereit für Ihr nächstes großes Projekt? Kontaktieren Sie uns!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-effect p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-6 gradient-text">
                Kontaktinformationen
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">📍</div>
                  <div>
                    <div className="font-semibold text-white mb-1">Adresse</div>
                    <div className="text-white/70">
                      Innovation Street 123<br />
                      10115 Berlin, Deutschland
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-3xl">📧</div>
                  <div>
                    <div className="font-semibold text-white mb-1">Email</div>
                    <div className="text-white/70">contact@nexatech.de</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-3xl">📱</div>
                  <div>
                    <div className="font-semibold text-white mb-1">Telefon</div>
                    <div className="text-white/70">+49 30 123 456 78</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-effect p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-6 gradient-text">
                Folgen Sie uns
              </h3>
              <div className="flex gap-4">
                {['LinkedIn', 'Twitter', 'GitHub', 'Instagram'].map((social) => (
                  <motion.button
                    key={social}
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 glass-effect rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    {social[0]}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="glass-effect p-8 rounded-3xl"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <div>
                <label className="block text-white mb-2 font-semibold">Name</label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-primary focus:outline-none transition-colors"
                  placeholder="Ihr Name"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-semibold">Email</label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-primary focus:outline-none transition-colors"
                  placeholder="ihre.email@beispiel.de"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-semibold">Nachricht</label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Erzählen Sie uns von Ihrem Projekt..."
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-bold text-lg animate-glow"
              >
                Nachricht senden
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
