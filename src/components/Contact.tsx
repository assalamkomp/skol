import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const contactInfo = [
    {
      icon: MapPin,
      title: "Alamat",
      content: "Jl. Pendidikan Vokasi No. 456, Jakarta Timur 13450",
    },
    {
      icon: Phone,
      title: "Telepon",
      content: "(021) 8765-4321",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@smksantana2.sch.id",
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      content: "Senin - Sabtu: 07:00 - 16:00",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Animated Background Circles */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Hubungi Kami</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Tertarik bergabung dengan SMK Santana 2? Hubungi kami untuk informasi lebih lanjut
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{
                      scale: 1.05,
                      y: -5,
                      transition: { type: "spring", stiffness: 300 },
                    }}
                    className="bg-white p-6 rounded-xl shadow-lg relative overflow-hidden group cursor-pointer"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    />
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-8 h-8 text-blue-600 mb-4" />
                    </motion.div>
                    <h3 className="mb-2">{info.title}</h3>
                    <p className="text-gray-600">{info.content}</p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white p-6 rounded-xl shadow-lg"
            >
              <h3 className="mb-4">Lokasi Kami</h3>
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center relative overflow-hidden group">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <MapPin className="w-12 h-12 text-blue-600" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 bg-blue-500/10"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0, 0.3],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-xl shadow-lg relative overflow-hidden"
          >
            <motion.div
              className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 0.3, 0.5],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            
            <h3 className="mb-6">Form Pendaftaran</h3>
            <form className="space-y-6 relative z-10">
              <motion.div
                animate={{
                  scale: focusedField === "name" ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Nama Lengkap
                </label>
                <motion.input
                  type="text"
                  id="name"
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Nama Anda"
                />
              </motion.div>
              
              <motion.div
                animate={{
                  scale: focusedField === "email" ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  Email
                </label>
                <motion.input
                  type="email"
                  id="email"
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="email@example.com"
                />
              </motion.div>
              
              <motion.div
                animate={{
                  scale: focusedField === "jurusan" ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <label htmlFor="jurusan" className="block text-gray-700 mb-2">
                  Jurusan yang Diminati
                </label>
                <motion.select
                  id="jurusan"
                  onFocus={() => setFocusedField("jurusan")}
                  onBlur={() => setFocusedField(null)}
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                >
                  <option>Pilih Jurusan</option>
                  <option>Rekayasa Perangkat Lunak</option>
                  <option>Teknik Kendaraan Ringan</option>
                  <option>Tata Boga</option>
                  <option>Teknik Instalasi Listrik</option>
                  <option>Teknik Gambar Bangunan</option>
                  <option>Teknik Mesin</option>
                  <option>Teknik Komputer & Jaringan</option>
                  <option>Tata Busana</option>
                </motion.select>
              </motion.div>
              
              <motion.div
                animate={{
                  scale: focusedField === "message" ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <label htmlFor="message" className="block text-gray-700 mb-2">
                  Pesan
                </label>
                <motion.textarea
                  id="message"
                  rows={5}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="Tulis pesan atau pertanyaan Anda..."
                ></motion.textarea>
              </motion.div>
              
              <motion.button
                type="submit"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(37, 99, 235, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-lg transition-all flex items-center justify-center gap-2 group"
              >
                <span>Kirim Pendaftaran</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Send className="w-5 h-5" />
                </motion.div>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}