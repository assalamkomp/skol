import { GraduationCap, Users, Award, BookOpen } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const stats = [
    { icon: GraduationCap, label: "Siswa Aktif", value: "1,500+", color: "bg-blue-500" },
    { icon: Users, label: "Tenaga Pengajar", value: "100+", color: "bg-green-500" },
    { icon: Award, label: "Prestasi", value: "200+", color: "bg-purple-500" },
    { icon: BookOpen, label: "Jurusan", value: "8+", color: "bg-orange-500" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Floating Background Elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Tentang SMK Kami</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            SMK Santana 2 adalah lembaga pendidikan vokasi di bawah Yayasan Pendidikan Kejuruan Santana Haris yang berfokus pada pengembangan 
            keterampilan teknis dan profesional untuk mempersiapkan siswa menghadapi dunia kerja.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                variants={item}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  transition: { type: "spring", stiffness: 300 },
                }}
                className="bg-white p-6 rounded-lg shadow-md text-center relative overflow-hidden group cursor-pointer"
              >
                <motion.div
                  className={`absolute inset-0 ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                />
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                </motion.div>
                <motion.div
                  initial={{ scale: 1 }}
                  whileInView={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                  className="text-gray-900 mb-2"
                >
                  {stat.value}
                </motion.div>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="mb-4">Visi Kami</h3>
            <p className="text-gray-600 mb-6">
              Menjadi SMK unggul yang menghasilkan lulusan profesional, kompeten, 
              berkarakter, dan siap bersaing di era industri 4.0.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: "Akreditasi", value: "A", color: "bg-blue-600" },
              { label: "Tahun Berdiri", value: "1990", color: "bg-green-600" },
            ].map((info, idx) => (
              <motion.div
                key={idx}
                whileHover={{
                  scale: 1.05,
                  rotate: [0, -2, 2, -2, 0],
                  transition: { duration: 0.5 },
                }}
                className={`${info.color} p-6 rounded-lg text-white`}
              >
                <p className="mb-2">{info.label}</p>
                <div>{info.value}</div>
              </motion.div>
            ))}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-purple-600 p-6 rounded-lg text-white col-span-2"
            >
              <p className="mb-2">Fasilitas Lengkap</p>
              <p>Workshop, Lab Komputer, Lab Bahasa, Perpustakaan Digital, dan Studio Praktik</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}