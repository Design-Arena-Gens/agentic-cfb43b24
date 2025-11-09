'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    description: 'Intelligente Automatisierung und prädiktive Analysen für Ihr Business',
    features: ['Deep Learning', 'NLP', 'Computer Vision', 'Predictive Analytics'],
  },
  {
    icon: '☁️',
    title: 'Cloud Solutions',
    description: 'Skalierbare und sichere Cloud-Infrastruktur auf AWS, Azure & GCP',
    features: ['Cloud Migration', 'DevOps', 'Kubernetes', 'Microservices'],
  },
  {
    icon: '🔐',
    title: 'Cybersecurity',
    description: 'Umfassender Schutz Ihrer digitalen Assets und Infrastruktur',
    features: ['Penetration Testing', 'SOC', 'Zero Trust', 'Compliance'],
  },
  {
    icon: '📱',
    title: 'App Development',
    description: 'Native und Cross-Platform Apps mit modernsten Frameworks',
    features: ['React Native', 'Flutter', 'Progressive Web Apps', 'IoT'],
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    description: 'Außergewöhnliche User Experience durch innovatives Design',
    features: ['Design Systems', '3D Graphics', 'Motion Design', 'Prototyping'],
  },
  {
    icon: '⚡',
    title: 'Blockchain & Web3',
    description: 'Dezentralisierte Lösungen für die Zukunft des Internets',
    features: ['Smart Contracts', 'DeFi', 'NFTs', 'DAOs'],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl font-bold mb-6">
            Unsere <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Maßgeschneiderte Lösungen für jede Herausforderung der digitalen Welt
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-effect p-8 rounded-3xl glow-border group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 gradient-text">
                {service.title}
              </h3>
              <p className="text-white/70 mb-6">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 text-sm bg-primary/10 border border-primary/30 rounded-full text-primary"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
