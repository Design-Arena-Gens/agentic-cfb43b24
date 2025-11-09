'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const projects = [
  {
    title: 'FinTech AI Platform',
    category: 'Künstliche Intelligenz',
    description: 'ML-basierte Finanzanalyse mit Echtzeit-Marktprognosen',
    tags: ['TensorFlow', 'React', 'AWS'],
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Healthcare IoT System',
    category: 'Internet of Things',
    description: 'Vernetztes Gesundheitsmonitoring mit 50k+ Geräten',
    tags: ['IoT', 'Node.js', 'Azure'],
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    title: 'NFT Marketplace',
    category: 'Blockchain',
    description: 'Dezentraler Marktplatz mit Smart Contract Integration',
    tags: ['Solidity', 'Web3', 'IPFS'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'AR Shopping Experience',
    category: 'Augmented Reality',
    description: 'Immersive 3D-Produktvisualisierung für E-Commerce',
    tags: ['Three.js', 'WebXR', 'React'],
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'Smart City Dashboard',
    category: 'Data Analytics',
    description: 'Echtzeit-Analyse von Stadtdaten mit KI-Insights',
    tags: ['Python', 'D3.js', 'Kafka'],
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'Voice AI Assistant',
    category: 'Natural Language',
    description: 'Mehrsprachiger KI-Assistent mit Kontext-Verständnis',
    tags: ['GPT-4', 'WebRTC', 'Node.js'],
    gradient: 'from-pink-500 to-rose-500',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl font-bold mb-6">
            Erfolgs<span className="gradient-text">geschichten</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Innovative Projekte, die die Zukunft gestalten
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="glass-effect p-8 rounded-3xl h-full relative overflow-hidden cursor-pointer">
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  <div className="text-sm text-primary mb-3 font-semibold">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text transition-all">
                    {project.title}
                  </h3>
                  <p className="text-white/70 mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover effect */}
                <motion.div
                  className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br from-primary to-secondary rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity"
                  whileHover={{ scale: 1.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View more button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 glass-effect rounded-full text-white font-bold border-2 border-primary/50 hover:border-primary transition-colors"
          >
            Alle Projekte ansehen →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
