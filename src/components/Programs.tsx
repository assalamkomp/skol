import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Cpu, Car, Utensils, Scissors, Building2, Zap, Wrench, Code } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function Programs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const programs = [
    {
      icon: Code,
      title: "Rekayasa Perangkat Lunak",
      description: "Pemrograman, web development, mobile apps, dan software engineering",
      image: "https://images.unsplash.com/photo-1558301204-e3226482a77b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHByb2dyYW1taW5nJTIwY2xhc3N8ZW58MXx8fHwxNzY0MjE0NjAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "bg-blue-500",
    },
    {
      icon: Car,
      title: "Teknik Kendaraan Ringan",
      description: "Perawatan dan perbaikan otomotif dengan teknologi terkini",
      image: "https://images.unsplash.com/photo-1672844825476-66737d85bfce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwd29ya3Nob3B8ZW58MXx8fHwxNzY0MTUzMjA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "bg-green-500",
    },
    {
      icon: Utensils,
      title: "Tata Boga",
      description: "Kuliner profesional, pastry, dan hospitality management",
      image: "https://images.unsplash.com/photo-1759701547641-5dc42f9268f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWxpbmFyeSUyMGNvb2tpbmclMjBzY2hvb2x8ZW58MXx8fHwxNzY0MjE0NjAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "bg-orange-500",
    },
    {
      icon: Zap,
      title: "Teknik Instalasi Listrik",
      description: "Instalasi tenaga listrik dan sistem kelistrikan modern",
      image: "https://images.unsplash.com/photo-1605781231474-f60dea478e8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHRlY2hub2xvZ3klMjBsYWJ8ZW58MXx8fHwxNzY0MjE0NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "bg-yellow-500",
    },
    {
      icon: Building2,
      title: "Teknik Gambar Bangunan",
      description: "Desain arsitektur dan teknik konstruksi bangunan",
      image: "https://images.unsplash.com/photo-1719159381916-062fa9f435a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2NhdGlvbmFsJTIwc2Nob29sJTIwd29ya3Nob3B8ZW58MXx8fHwxNzY0MjE0NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "bg-purple-500",
    },
    {
      icon: Wrench,
      title: "Teknik Mesin",
      description: "Manufaktur, CNC, dan pemesinan presisi tinggi",
      image: "https://images.unsplash.com/photo-1601119462238-d7f347e41844?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxkaW5nJTIwd29ya3Nob3AlMjB0cmFpbmluZ3xlbnwxfHx8fDE3NjQyMTQ2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "bg-red-500",
    },
    {
      icon: Cpu,
      title: "Teknik Komputer & Jaringan",
      description: "Networking, cybersecurity, dan sistem komputer",
      image: "https://images.unsplash.com/photo-1605781231474-f60dea478e8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHRlY2hub2xvZ3klMjBsYWJ8ZW58MXx8fHwxNzY0MjE0NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "bg-indigo-500",
    },
    {
      icon: Scissors,
      title: "Tata Busana",
      description: "Fashion design, garment production, dan textile",
      image: "https://images.unsplash.com/photo-1719159381916-062fa9f435a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2NhdGlvbmFsJTIwc2Nob29sJTIwd29ya3Nob3B8ZW58MXx8fHwxNzY0MjE0NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "bg-pink-500",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-white relative overflow-hidden">
      {/* Animated Background Pattern */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle, #3b82f6 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "30px 30px"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Jurusan Kami</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Pilih jurusan yang sesuai dengan minat dan bakatmu untuk mempersiapkan karir profesional
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{
                  y: -15,
                  transition: { type: "spring", stiffness: 300 },
                }}
                className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ImageWithFallback
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <motion.div
                    className={`absolute inset-0 ${program.color} mix-blend-multiply opacity-60`}
                    whileHover={{ opacity: 0.8 }}
                  />
                  <motion.div
                    className="absolute top-4 right-4 bg-white p-3 rounded-full"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className={`w-6 h-6 ${program.color.replace('bg-', 'text-')}`} />
                  </motion.div>
                </div>
                <div className="p-6">
                  <motion.h3
                    className="mb-3"
                    whileHover={{ x: 5 }}
                  >
                    {program.title}
                  </motion.h3>
                  <p className="text-gray-600">{program.description}</p>
                  <motion.div
                    className="mt-4 flex items-center text-blue-600"
                    initial={{ x: 0 }}
                    whileHover={{ x: 10 }}
                  >
                    <span>Pelajari lebih lanjut</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}