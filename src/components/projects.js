import { motion } from 'framer-motion';

export default function Projects() {
  const data = [
    { 
      name: "GUMEL APP", 
      desc: "Aplikasi manajemen nilai guru dengan fitur yang komprehensif",
      tech: ["PHP", "MySQL", "Bootstrap"],
      link: "#",
      github: "#"
    },
    { 
      name: "AI Generate Text", 
      desc: "Aplikasi AI berbasis PHP MVC untuk menghasilkan teks otomatis",
      tech: ["PHP", "OpenAI API", "MVC"],
      link: "#",
      github: "#"
    },
    { 
      name: "Kurikulum App", 
      desc: "Sistem manajemen kurikulum sekolah yang modern dan efisien",
      tech: ["React", "Node.js", "MongoDB"],
      link: "#",
      github: "#"
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">🧱 Proyek Saya</h2>
          <p className="text-primary/80 max-w-2xl mx-auto">
            Berikut adalah beberapa proyek yang telah saya kembangkan menggunakan berbagai teknologi modern
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data.map((project, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="bg-background border border-accent/20 rounded-xl p-6 hover:border-accent/50 transition-all"
            >
              <h3 className="text-xl font-semibold mb-3">{project.name}</h3>
              <p className="text-primary/80 mb-4">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={project.link}
                  className="text-accent hover:text-accent/80 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Demo Live →
                </a>
                <a
                  href={project.github}
                  className="text-primary/80 hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub →
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}