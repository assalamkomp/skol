import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Calendar } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function News() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const newsItems = [
    {
      title: "Juara Nasional Lomba Kompetensi Siswa",
      date: "15 November 2025",
      description: "Siswa RPL meraih medali emas dalam LKS tingkat nasional bidang Web Technologies",
      image: "https://images.unsplash.com/photo-1558301204-e3226482a77b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHByb2dyYW1taW5nJTIwY2xhc3N8ZW58MXx8fHwxNzY0MjE0NjAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Kerjasama dengan Industri Otomotif",
      date: "1 November 2025",
      description: "MOU dengan perusahaan otomotif terkemuka untuk program magang siswa",
      image: "https://images.unsplash.com/photo-1672844825476-66737d85bfce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwd29ya3Nob3B8ZW58MXx8fHwxNzY0MTUzMjA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Workshop Industri 4.0 dan IoT",
      date: "20 Oktober 2025",
      description: "Pelatihan intensif teknologi IoT untuk guru dan siswa jurusan TKJ",
      image: "https://images.unsplash.com/photo-1605781231474-f60dea478e8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHRlY2hub2xvZ3klMjBsYWJ8ZW58MXx8fHwxNzY0MjE0NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section id="news" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Floating Shapes */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-blue-300/20 rounded-full"
        animate={{
          y: [0, 40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Berita & Prestasi</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Update terbaru tentang kegiatan dan pencapaian siswa SMK Santana 2
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{
                y: -10,
                transition: { type: "spring", stiffness: 300 },
              }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  transition={{ duration: 0.4 }}
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </div>
              <div className="p-6">
                <motion.div
                  className="flex items-center text-gray-500 mb-3"
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                  </motion.div>
                  <span>{item.date}</span>
                </motion.div>
                <h3 className="mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <motion.a
                  href="#"
                  className="text-blue-600 hover:text-blue-700 inline-flex items-center"
                  whileHover={{ x: 5 }}
                >
                  Baca selengkapnya
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="ml-2"
                  >
                    →
                  </motion.span>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}