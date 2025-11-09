'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">NexaTech</h3>
            <p className="text-white/70 mb-4">
              Ihre Partner für innovative IT-Lösungen und digitale Transformation
            </p>
            <div className="flex gap-4">
              {['🔗', '💼', '📸', '🎯'].map((icon, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="w-10 h-10 glass-effect rounded-full flex items-center justify-center hover:text-primary transition-colors"
                >
                  {icon}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-white/70">
              <li className="hover:text-primary cursor-pointer transition-colors">AI Development</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Cloud Solutions</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Cybersecurity</li>
              <li className="hover:text-primary cursor-pointer transition-colors">App Development</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-4">Unternehmen</h4>
            <ul className="space-y-2 text-white/70">
              <li className="hover:text-primary cursor-pointer transition-colors">Über uns</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Karriere</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Blog</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Partner</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-white mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-white/70">
              <li className="hover:text-primary cursor-pointer transition-colors">Impressum</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Datenschutz</li>
              <li className="hover:text-primary cursor-pointer transition-colors">AGB</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Cookies</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © {currentYear} NexaTech. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6 text-sm text-white/60">
            <span className="hover:text-primary cursor-pointer transition-colors">
              Made with ❤️ in Berlin
            </span>
            <span className="hover:text-primary cursor-pointer transition-colors">
              Version 2.0
            </span>
          </div>
        </div>
      </div>

      {/* Background effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
    </footer>
  );
}
