import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-accent/20 shadow-xl"
        >
          <img
            src="/wajah.jpeg"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Halo, Saya Akdann 👋
        </h1>
        <h2 className="text-xl md:text-2xl text-accent mb-6">
          Graphic Designer • 3D Artist • Editor Video
        </h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
          Siswa SMKN 1 Probolinggo kelas XI RPL dengan ketertarikan mendalam dalam dunia digital kreatif. Menekuni editing video, fotografi, dan modeling 3D untuk menghasilkan karya-karya yang menarik dan inovatif
        </p>
        <div className="space-x-4">
          <a
            href="#about"
            className="bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-lg transition-all"
          >
            Tentang Saya
          </a>
          <a
            href="#contact"
            className="border border-accent text-accent hover:bg-accent hover:text-white px-6 py-3 rounded-lg transition-all"
          >
            Hubungi Saya
          </a>
        </div>
      </motion.div>
    </section>
  );
}