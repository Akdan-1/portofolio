import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl font-bold mb-4">Tentang Saya</h2>
              <div className="space-y-4 text-primary/80">
                <p>
                  Halo! Saya <span className="text-accent font-medium">Muhammad Akhdan Nafis Ma'ruf</span>,
                  seorang siswa berusia 17 tahun yang saat ini menempuh pendidikan di SMKN 1 Probolinggo jurusan RPL (Rekayasa Perangkat Lunak) kelas XI.
                </p>
                <p>
                  Saya memiliki hobi dalam bidang editing video, fotografi, dan pemodelan 3D. Kombinasi antara 
                  kemampuan teknis dan kreativitas memungkinkan saya untuk menciptakan berbagai karya digital yang menarik.
                </p>
                <div className="pt-4">
                  <h3 className="text-xl font-semibold mb-3">Keahlian</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm">
                      Desain Grafis
                    </span>
                    <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm">
                      Pemodelan 3D
                    </span>
                    <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm">
                      UI/UX Design
                    </span>
                  </div>
                </div>
              </div>
              
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="max-w-4xl mx-auto w-full"
            >
              <div className="flex justify-center items-center gap-12 mx-auto">
                <motion.div
                  whileHover={{ scale: 1.02, zIndex: 10 }}
                  className="w-[350px] h-[220px] rounded-2xl overflow-hidden bg-accent/10 relative shadow-lg"
                >
                  <img 
                    src="/Gambar1.png"
                    alt="Profile Picture 1"
                    className="w-full h-full object-contain"
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02, zIndex: 10 }}
                  className="w-[350px] h-[220px] rounded-2xl overflow-hidden bg-accent/10 relative shadow-lg"
                >
                  <img 
                    src="/Gambar2.png"
                    alt="Profile Picture 2"
                    className="w-full h-full object-contain"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}