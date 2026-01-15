"use client";

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  Layers,
  PackageOpen,
  LineChart,
  Users,
  Zap,
  Smartphone,
  Shield,
  Clock,
  UserCheck,
  TrendingUp,
  Menu,
  Box,
  Plus,
  ArrowRight
} from 'lucide-react';

function ParallaxText({ children, speed = 0.5 }: { children: React.ReactNode, speed?: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);

  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  );
}

function RevealSection({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const backgroundY = useTransform(smoothProgress, [0, 1], ["0%", "30%"]);
  const rotateGlow = useTransform(smoothProgress, [0, 1], [0, 360]);

  return (
    <div ref={containerRef} className="antialiased selection:bg-amber-500 selection:text-black min-h-screen text-white relative overflow-x-hidden font-sans bg-[#020204]">
      {/* Intense Parallax Background Image */}
      <motion.div
        style={{ y: backgroundY }}
        className="fixed inset-0 w-full h-[140%] -z-20 top-[-20%]"
      >
        <img
          alt="Background"
          className="w-full h-full object-cover scale-110"
          src="https://images.unsplash.com/photo-1614850523296-e8c041de239b?q=80&w=3840&auto=format&fit=crop"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </motion.div>

      {/* Floating Animated Elements */}
      <motion.div
        style={{ rotate: rotateGlow }}
        className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-amber-500/10 rounded-full blur-[120px] -z-10"
      />
      <motion.div
        style={{ rotate: rotateGlow, rotateY: 180 }}
        className="fixed bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-orange-900/20 rounded-full blur-[150px] -z-10"
      />

      {/* BEGIN: Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md bg-black/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="text-amber-500 w-8 h-8" />
            <span className="text-2xl font-bold tracking-tighter text-white">StockMate</span>
          </div>
          <nav className="hidden md:flex items-center gap-10 text-sm font-semibold text-gray-400">
            <Link href="#features" className="hover:text-white transition-all hover:scale-105">Fitur</Link>
            <Link href="#solutions" className="hover:text-white transition-all hover:scale-105">Solusi</Link>
            <Link href="/login" className="hover:text-white transition-all hover:scale-105">Masuk</Link>
            <Link href="/register" className="bg-gold-gradient text-black px-6 py-2.5 rounded-full hover:shadow-[0_0_20px_rgba(217,119,6,0.6)] transition-all transform hover:scale-105 active:scale-95">
              Daftar Gratis
            </Link>
          </nav>
          <button className="md:hidden text-white"><Menu /></button>
        </div>
      </header>

      <main className="relative">
        {/* HERO SECTION */}
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="mb-6 px-4 py-1 border border-amber-500/30 rounded-full bg-amber-500/5 backdrop-blur-sm text-amber-500 text-xs font-bold tracking-widest uppercase"
          >
            The Future of Inventory Management
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter"
          >
            <span className="text-gradient-white">Revolusi Cara Anda</span><br />
            <span className="text-gradient-gold">Kelola Bisnis</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 text-xl max-w-2xl mb-12 leading-relaxed"
          >
            Optimalkan stok, percepat transaksi, dan kembangkan bisnis Anda dengan ekosistem manajemen inventaris paling cerdas.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Link href="/register">
              <button className="px-10 py-5 bg-gold-gradient text-amber-950 font-black rounded-2xl hover:shadow-[0_20px_40px_rgba(217,119,6,0.5)] transition-all hover:-translate-y-2 flex items-center gap-2 group cursor-pointer border border-amber-400/20">
                Mulai Sekarang Gratis <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
            </Link>
            <button className="px-10 py-5 border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
              Tonton Demo
            </button>
          </motion.div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-white rounded-full"></div>
            </div>
          </div>
        </section>

        {/* DETAILED SOLUTIONS - LONG CONTENT FOR SCROLLING */}
        <div id="solutions" className="py-20 space-y-40">

          {/* Section 1: Stock Power */}
          <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
            <RevealSection>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Kontrol Stok <span className="text-amber-500">Tanpa Batas</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Lupakan pencatatan manual yang melelahkan. StockMate mengotomatiskan setiap pergerakan barang Anda dengan presisi milimeter.
              </p>
              <ul className="space-y-4">
                {[
                  "Pelacakan SKU real-time di berbagai gudang",
                  "Notifikasi otomatis saat stok menipis (Low Stock Alert)",
                  "Import data massal dari Excel dengan satu klik",
                  "Scan barcode instan untuk input cepat"
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <div className="mt-1 p-1 bg-amber-500/20 rounded-full text-amber-500">
                      <Plus size={14} strokeWidth={4} />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </RevealSection>
            <div className="relative">
              <ParallaxText speed={-0.3}>
                <div className="aspect-square bg-gradient-to-br from-amber-500/20 to-orange-900/10 border border-white/10 rounded-[2rem] flex items-center justify-center p-12 overflow-hidden group">
                  <Box className="w-full h-full text-amber-500/40 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 flex items-center justify-center rotate-45">
                    <div className="w-px h-[200%] bg-white/5"></div>
                    <div className="w-px h-[200%] bg-white/5 translate-x-20"></div>
                    <div className="w-px h-[200%] bg-white/5 -translate-x-20"></div>
                  </div>
                </div>
              </ParallaxText>
            </div>
          </section>

          {/* Section 2: Analytics Power */}
          <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1 relative">
              <ParallaxText speed={0.3}>
                <div className="aspect-square bg-gradient-to-tr from-blue-500/20 to-indigo-900/10 border border-white/10 rounded-[2rem] flex items-center justify-center p-12 overflow-hidden group">
                  <LineChart className="w-full h-full text-blue-400/40 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-blue-500/5 animate-pulse"></div>
                </div>
              </ParallaxText>
            </div>
            <RevealSection>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight order-1 md:order-2">
                Analitik yang <span className="text-blue-400">Bicara Data</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Jangan menebak-nebak masa depan bisnis Anda. Lihat tren penjualan dan laporan laba-rugi secara visual dan mendalam.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-blue-400 font-bold text-2xl mb-1">98%</div>
                  <div className="text-xs text-gray-500 uppercase">Akurasi Peramalan</div>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-blue-400 font-bold text-2xl mb-1">Live</div>
                  <div className="text-xs text-gray-500 uppercase">Updates Data</div>
                </div>
              </div>
            </RevealSection>
          </section>

          {/* Section 3: Collaboration */}
          <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
            <RevealSection>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Kolaborasi Tim <span className="text-green-400">Tanpa Sekat</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Kelola hak akses staff, pantau shift, dan pastikan setiap transaksi tercatat dengan transparan. Bisnis besar membutuhkan tim yang sinkron.
              </p>
              <div className="space-y-6">
                <div className="flex gap-6 items-center">
                  <div className="w-14 h-14 rounded-2xl bg-green-400/10 border border-green-400/20 flex items-center justify-center text-green-400 shrink-0">
                    <Users size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold">Multi-Role System</h4>
                    <p className="text-sm text-gray-500">Manager, Kasir, atau Warehouse? Semua punya porsinya.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-center">
                  <div className="w-14 h-14 rounded-2xl bg-green-400/10 border border-green-400/20 flex items-center justify-center text-green-400 shrink-0">
                    <Shield size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold">Keamanan Militer</h4>
                    <p className="text-sm text-gray-500">Enkripsi data 256-bit menjaga rahasia bisnis Anda tetap aman.</p>
                  </div>
                </div>
              </div>
            </RevealSection>
            <div className="relative">
              <ParallaxText speed={-0.4}>
                <div className="aspect-video bg-gradient-to-bl from-green-500/20 to-teal-900/10 border border-white/10 rounded-[2rem] flex items-center justify-center p-12 overflow-hidden shadow-2xl">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-400/50 blur-lg"></div>
                    <div className="w-12 h-12 rounded-full bg-blue-400/50 blur-lg translate-y-10"></div>
                    <div className="w-12 h-12 rounded-full bg-amber-400/50 blur-lg -translate-y-10"></div>
                  </div>
                </div>
              </ParallaxText>
            </div>
          </section>
        </div>

        {/* FEATURES GRID SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-40 border-t border-white/5" id="features">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Fitur Unggulan</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Kami menyederhanakan kompleksitas manajemen stok agar Anda bisa fokus pada pertumbuhan.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: PackageOpen, title: "Manajemen SKU", desc: "Organisir ribuan produk dengan kategori dan varian tanpa pusing." },
              { icon: LineChart, title: "Proyeksi Profit", desc: "Hitung potensi keuntungan dari stok yang tersedia secara otomatis." },
              { icon: Smartphone, title: "Mobile Ready", desc: "Akses dashboard Anda dari smartphone kapanpun dan dimanapun." },
              { icon: Zap, title: "Auto Re-order", desc: "Sistem cerdas yang menyarankan kapan Anda harus memesan barang lagi." },
              { icon: UserCheck, title: "Akses Kontrol", desc: "Batasi akses data sensitif hanya untuk orang kepercayaan Anda." },
              { icon: Clock, title: "Histori Lengkap", desc: "Audit setiap perubahan stok dengan log aktivitas mendetail." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-10 rounded-[2rem] hover:shadow-[0_20px_60px_-15px_rgba(217,119,6,0.1)] group"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all duration-500">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA FINAL SECTION */}
        <section className="max-w-5xl mx-auto px-6 py-40">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="highlight-card rounded-[3.5rem] p-16 md:p-24 text-center bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/20 relative overflow-hidden"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-10 leading-tight">
              Siap Mengubah <br /> <span className="text-gradient-gold">Nasib Toko Anda?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
              Bergabunglah dengan pelaku bisnis modern yang sudah meninggalkan cara lama. Aktifkan StockMate Anda sekarang.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/register">
                <button className="px-12 py-5 bg-gold-gradient text-amber-950 font-black rounded-full hover:shadow-2xl transition-all hover:scale-105 active:scale-95 cursor-pointer border border-amber-400/20">
                  Mulai Gratis Sekarang
                </button>
              </Link>
              <button className="px-12 py-5 border border-white/10 rounded-full hover:bg-white/5 transition-all cursor-pointer">
                Hubungi Marketing
              </button>
            </div>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-black/80 backdrop-blur-3xl pt-20 pb-10 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-20 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <Layers className="text-amber-500 w-6 h-6" />
                <span className="text-xl font-bold tracking-tighter text-white">StockMate</span>
              </div>
              <p className="text-gray-500 max-w-sm mb-8">
                Sistem pengelolaan inventaris tercanggih yang lahir untuk mendukung pertumbuhan UMKM di era digital.
              </p>
            </div>
            <div>
              <h5 className="font-black text-white mb-8 border-b border-amber-500/50 inline-block">Product</h5>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li className="hover:text-amber-500 transition-colors cursor-pointer">Fitur</li>
                <li className="hover:text-amber-500 transition-colors cursor-pointer">Harga</li>
                <li className="hover:text-amber-500 transition-colors cursor-pointer">Integrasi</li>
                <li className="hover:text-amber-500 transition-colors cursor-pointer">Mobile App</li>
              </ul>
            </div>
            <div>
              <h5 className="font-black text-white mb-8 border-b border-amber-500/50 inline-block">Company</h5>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li className="hover:text-amber-500 transition-colors cursor-pointer">Tentang Kami</li>
                <li className="hover:text-amber-500 transition-colors cursor-pointer">Karir</li>
                <li className="hover:text-amber-500 transition-colors cursor-pointer">Hubungi Kami</li>
                <li className="hover:text-amber-500 transition-colors cursor-pointer">Blog</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 text-gray-600 text-xs gap-4">
            <p>© 2026 StockMate inventory management. All rights reserved.</p>
            <div className="flex gap-8">
              <span className="hover:text-amber-500 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-amber-500 cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
