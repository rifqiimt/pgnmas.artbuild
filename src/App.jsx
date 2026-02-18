import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowLeft, Plus, ChevronRight, ArrowUpRight, Instagram, Facebook, Twitter, Building2, X, List } from 'lucide-react';

// --- COMPONENT FADE IN EFFECT ---
// Komponen ini membungkus elemen lain untuk memberikan efek animasi saat masuk viewport
const FadeInSection = ({ children, delay = '0ms' }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        // PERUBAHAN: Efek hanya terjadi sekali (Trigger Once)
        if (entry.isIntersecting) {
            setVisible(true);
            // Setelah elemen terlihat, kita hentikan observasi agar tidak hilang lagi saat scroll up
            observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 }); // 10% elemen terlihat baru trigger

    const { current } = domRef;
    if (current) observer.observe(current);
    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  return (
    <div
      ref={domRef}
      style={{ transitionDelay: delay }}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible 
          ? 'opacity-100 translate-y-0 blur-none' 
          : 'opacity-0 translate-y-24 blur-sm'
      }`}
    >
      {children}
    </div>
  );
};

// Logo Component - Menggunakan art.png
const Logo = ({ className, isWhiteMode }) => (
  <img 
    src="art.png" 
    alt="ARTBUILD Logo" 
    className={`${className} object-contain transition-all duration-300 ${isWhiteMode ? 'brightness-0 invert' : ''}`}
  />
);

// Data Lengkap Proyek
const ALL_PROJECTS = {
  internal: [
    "Pekerjaan Sewa Furniture Lt. 9, 10, dan 11 Graha PGAS",
    "Pengadaan Sewa Ruang Gedung Kantor PGN Juanda Th 2024",
    "Pekerjaan Ground Improvement West Pangkah, SAKA Indonesia",
    "Pekerjaan Re-layout Lantai 3 Gedung C Kantor Pusat PT PGAS Solution",
    "Pekerjaan Penggantian Atap dan Kanopi Gedung A Kantor PGN Ketapang",
    "Pekerjaan Penggantian Perlengkapan Akomodasi Mess Pagardewa",
    "Pembangunan Lapangan Basket Outdoor Universitas Udayana",
    "Pekerjaan Renovasi Training Center Klender PT PGAS Solution",
    "Pekerjaan Pembangunan Gedung Kantor Bekasi"
  ],
  external: [
    "Konstruksi Interior Exclusive Showroom Gedung Oil Center (Pertamina Lubricants)",
    "Renovasi Lantai 7 Wing 3 Pertamina EP CEPU",
    "Pemasangan Display Signage Ruang Meeting PT Pertamina Gas (Graha Pertamina Lt 20)",
    "Furniture dan Sipil Peralihan Ruang Kerja Lt.21 PT Pertamina International Shipping",
    "Rejuvenate Bright Store Bintaro, Permata Hijau, Pancoran (PT Pertamina Retail)",
    "Renovasi Kantor di Area Perkantoran Pertamina Simprug",
    "Pekerjaan Ruang Exhibition PCU Goes to Campus Area A2 & B2",
    "Pekerjaan Ruang Exhibition PPN Goes to Campus Area C2",
    "Penyediaan Jasa Re-Fit Out Kantor MCC Lantai 15-16",
    "Renovasi Ruang Kerja Direktur Armada, VP, Fungsi LPSQ PTK Yos Sudarso",
    "Jasa Renovasi Ruangan Dewan Komisaris dan Direktorat SDM&PB Pertamina NRE"
  ]
};

// Main Application Component
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);

  // Handle scroll for navbar transparency effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="font-sans text-[#2A2A2A] bg-[#F9F8F6] overflow-x-hidden selection:bg-[#C4B5A5] selection:text-white scroll-smooth relative">
      {/* Load Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600;700&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        html { scroll-behavior: smooth; }
        
        .modal-scroll::-webkit-scrollbar { width: 6px; }
        .modal-scroll::-webkit-scrollbar-track { background: #f1f1f1; }
        .modal-scroll::-webkit-scrollbar-thumb { background: #888; border-radius: 3px; }
        .modal-scroll::-webkit-scrollbar-thumb:hover { background: #555; }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
      `}</style>

      {/* PROJECT LIST MODAL */}
      {showProjectModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
          <div className="bg-white w-full max-w-4xl max-h-[85vh] overflow-hidden shadow-2xl flex flex-col animate-fade-in-up rounded-sm">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <div>
                <h3 className="font-serif text-2xl text-[#2A2A2A]">Daftar Lengkap Proyek</h3>
                <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">2024 Portfolio</p>
              </div>
              <button 
                onClick={() => setShowProjectModal(false)}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="overflow-y-auto p-6 md:p-10 modal-scroll">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 bg-[#2A2A2A] text-white flex items-center justify-center text-xs font-serif">I</div>
                    <h4 className="text-sm font-bold uppercase tracking-widest">Internal PGN Group</h4>
                  </div>
                  <ul className="space-y-4">
                    {ALL_PROJECTS.internal.map((project, idx) => (
                      <li key={idx} className="flex gap-4 text-sm text-gray-600 border-b border-gray-100 pb-3 last:border-0 hover:text-black transition-colors">
                        <span className="text-gray-300 font-serif text-sm min-w-[20px]">{idx + 1}.</span>
                        {project}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 bg-gray-200 text-black flex items-center justify-center text-xs font-serif">E</div>
                    <h4 className="text-sm font-bold uppercase tracking-widest">Eksternal (Pertamina Group)</h4>
                  </div>
                  <ul className="space-y-4">
                    {ALL_PROJECTS.external.map((project, idx) => (
                      <li key={idx} className="flex gap-4 text-sm text-gray-600 border-b border-gray-100 pb-3 last:border-0 hover:text-black transition-colors">
                        <span className="text-gray-300 font-serif text-sm min-w-[20px]">{idx + 1}.</span>
                        {project}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-400 italic">
                  *Daftar ini mencakup proyek Design & Build yang telah diselesaikan maupun sedang berjalan di tahun 2024.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          <button 
            onClick={() => scrollToSection('services')}
            className={`text-xs uppercase tracking-[0.2em] font-medium cursor-pointer hover:opacity-70 transition-opacity bg-transparent border-none ${scrolled ? 'text-black' : 'text-white'}`}
          >
            Layanan
          </button>
          
          <div className="flex justify-center cursor-pointer" onClick={() => scrollToSection('home')}>
             <Logo className="h-14 w-auto" isWhiteMode={!scrolled} />
          </div>

          <button 
            onClick={() => scrollToSection('contact')}
            className={`text-xs uppercase tracking-[0.2em] font-medium cursor-pointer hover:opacity-70 transition-opacity bg-transparent border-none ${scrolled ? 'text-black' : 'text-white'}`}
          >
            Hubungi Kami
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="home.jpg" 
            alt="Corporate Architecture" 
            className="w-full h-full object-cover brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/20"></div>
        </div>

        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <FadeInSection delay="200ms">
            <h1 className="text-white font-serif text-[12vw] leading-none tracking-tighter mix-blend-overlay opacity-90">
                ARTBUILD
            </h1>
          </FadeInSection>
          <FadeInSection delay="400ms">
            <p className="mt-4 text-white/90 text-sm md:text-lg tracking-[0.2em] uppercase font-light max-w-2xl">
                Solusi & Inovasi Desain Ruang dan Bangunan
            </p>
          </FadeInSection>
        </div>

        <div className="absolute bottom-10 left-0 right-0 px-6 max-w-[1400px] mx-auto flex justify-between items-end text-white/80 text-xs tracking-widest uppercase">
          <div className="hidden md:block">Design & Build</div>
          <div className="cursor-pointer animate-bounce" onClick={() => scrollToSection('about')}>Scroll Down</div>
          <div className="hidden md:block">Est. 2024</div>
        </div>
      </header>

      {/* Intro Section (About) */}
      <section id="about" className="py-24 px-6 max-w-4xl mx-auto text-center scroll-mt-20">
        <FadeInSection>
            <p className="text-xs font-medium tracking-[0.2em] text-gray-500 mb-6 uppercase">Tentang Kami</p>
            <h2 className="font-serif text-3xl md:text-5xl leading-tight text-[#1a1a1a] mb-8">
            "Menghadirkan layanan renovasi, desain, dan konstruksi yang didukung oleh <span className="italic text-gray-500">tim profesional ahli.</span>"
            </h2>
            <p className="text-sm text-gray-600 max-w-lg mx-auto leading-relaxed mb-16">
            Kami fokus pada penyusunan RAB, penjadwalan, spesifikasi, hingga pelaksanaan fisik. 
            Layanan mencakup arsitektur, interior, dan furniture, serta pembuatan dokumen desain lengkap (Preliminary hingga DED).
            </p>
        </FadeInSection>

        {/* Polaroid Grid */}
        <FadeInSection delay="200ms">
            <div className="relative h-64 w-full flex justify-center items-center gap-4 mt-12">
            <div className="w-40 h-52 bg-white p-2 shadow-lg transform -rotate-6 transition-transform hover:rotate-0 z-10">
                <img src="us.jpg" className="w-full h-full object-cover filter sepia-[0.2]" alt="Office Interior" />
            </div>
            <div className="w-48 h-60 bg-white p-2 shadow-xl transform rotate-0 z-20 -mt-8">
                <img src="us1.jpg" className="w-full h-full object-cover" alt="Corporate Lounge" />
            </div>
            <div className="w-40 h-52 bg-white p-2 shadow-lg transform rotate-6 transition-transform hover:rotate-0 z-10">
                <img src="us2.jpg" className="w-full h-full object-cover filter grayscale-[0.3]" alt="Detail" />
            </div>
            </div>
        </FadeInSection>
        
        <FadeInSection delay="300ms">
            <div className="mt-12">
                <button 
                    onClick={() => scrollToSection('projects')}
                    className="text-xs uppercase tracking-[0.2em] border-b border-black pb-1 hover:text-gray-600 transition-colors"
                >
                    Lihat Portofolio Kami
                </button>
            </div>
        </FadeInSection>
      </section>

      {/* Skyline Loft Section (Featured Project) - REPLACED WITH VIDEO */}
      <section className="py-10 px-4 md:px-10 max-w-[1600px] mx-auto">
        <FadeInSection>
            <div className="relative w-full h-[80vh] overflow-hidden group bg-black">
                {/* VIDEO BACKGROUND */}
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                    poster="https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=2070&auto=format&fit=crop"
                >
                    {/* Generic modern interior/architecture video loop */}
                    <source src="video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                
                {/* Overlay Text Top Left - Clean */}
                <div className="absolute top-10 left-6 md:left-12 text-white">
                    <h3 className="font-serif text-5xl md:text-6xl mb-2">Enduro x Fastron</h3>
                    <p className="text-sm tracking-widest uppercase opacity-80">Lounge & Exhibition</p>
                    <button className="mt-6 px-6 py-2 border border-white/30 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
                        Lihat Proyek
                    </button>
                </div>

                {/* Floating Info Box Bottom Left - Minimalist */}
                <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 bg-white p-6 md:p-8 max-w-xs shadow-2xl">
                    <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                            <span className="text-xs font-bold uppercase tracking-wide">Klien</span>
                            <span className="text-xs text-gray-500">PT Pertamina Lubricants</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                            <span className="text-xs font-bold uppercase tracking-wide">Tahun</span>
                            <span className="text-xs text-gray-500">2024</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs font-bold uppercase tracking-wide">Status</span>
                            <span className="text-xs text-gray-500">Completed</span>
                        </div>
                    </div>
                </div>
            </div>
        </FadeInSection>
      </section>

      {/* Blueprint / Detail Section */}
      <section className="py-20 px-6 md:px-12 max-w-[1400px] mx-auto bg-white my-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeInSection>
                <div>
                    <h2 className="font-serif text-4xl md:text-5xl text-[#2A2A2A] mb-6 leading-tight">
                        Presisi dalam Perencanaan,<br/>Sempurna dalam Eksekusi.
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-md">
                    Kami menangani berbagai proyek mulai dari kafe, restoran, kantor, hingga perumahan.
                    Layanan teknis meliputi pembuatan <b>Preliminary Design</b>, <b>Detail Engineering Design (DED)</b>, hingga dokumen konstruksi.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-8 mt-10">
                    <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=400&q=80" className="w-full h-48 object-cover grayscale" alt="Technical Drawing" />
                    <div className="flex flex-col justify-end">
                            <p className="font-serif text-6xl text-gray-200 leading-none">05</p>
                            <p className="text-xs uppercase tracking-widest mt-2 font-bold">Lelang Dimenangkan</p>
                    </div>
                    </div>
                </div>
            </FadeInSection>

            <FadeInSection delay="200ms">
                <div className="bg-[#F5F5F5] p-8 md:p-12 relative">
                    <div className="absolute top-4 right-4 text-xs font-mono text-gray-400">DOC. 2024</div>
                    <div className="border border-gray-300 p-4 bg-white shadow-sm">
                        <img 
                            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80" 
                            alt="Engineering Design" 
                            className="w-full h-auto mix-blend-multiply opacity-80 filter contrast-125 grayscale"
                        />
                    </div>
                    <div className="mt-8 grid grid-cols-2 gap-4 text-[10px] uppercase tracking-wider text-gray-500 font-mono">
                        <div>
                            <span className="block font-bold text-black mb-1">Kontribusi 2024</span>
                            Rp 38,25 Miliar
                        </div>
                        <div>
                            <span className="block font-bold text-black mb-1">Fokus Pasar</span>
                            BUMN & Swasta
                        </div>
                        <div className="col-span-2 border-t border-gray-200 pt-4 mt-2">
                            <span className="block font-bold text-black mb-1">Klien Strategis</span>
                            SKK Migas, Pertamina Group, PGN
                        </div>
                    </div>
                </div>
            </FadeInSection>
        </div>
      </section>

      {/* Feature / Dark Section */}
      <section className="relative w-full py-32 bg-[#1a1a1a] text-white overflow-hidden">
         <div className="absolute inset-0 opacity-40">
            <img src="service0.jpg" className="w-full h-full object-cover grayscale" alt="Office Building" />
         </div>
         
         <div className="relative z-10 max-w-[1400px] mx-auto px-6 grid md:grid-cols-2">
            <FadeInSection>
                <div>
                    <h2 className="font-serif text-4xl mb-6">Pencapaian & Kinerja</h2>
                    <div className="space-y-6 mt-12 border-l border-white/20 pl-8">
                        <div>
                            <div className="flex items-center gap-4 mb-2">
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                                <h3 className="text-lg font-medium">Tingkat Kemenangan Tinggi</h3>
                            </div>
                            <p className="text-sm text-gray-400 max-w-xs pl-6">
                                Mengikuti 8 lelang di Kementerian & BUMN, berhasil memenangkan 5 di antaranya.
                            </p>
                        </div>
                        <div>
                            <div className="flex items-center gap-4 mb-2">
                                <div className="w-2 h-2 bg-white/50 rounded-full"></div>
                                <h3 className="text-lg font-medium">Ekspansi Pasar Luas</h3>
                            </div>
                            <p className="text-sm text-gray-400 max-w-xs pl-6">
                                Bekerja sama dengan Pertamina Group (Lubricants, Gas, Retail, NRE) dan SKK Migas.
                            </p>
                        </div>
                        <div>
                            <div className="flex items-center gap-4 mb-2">
                                <div className="w-2 h-2 bg-white/50 rounded-full"></div>
                                <h3 className="text-lg font-medium">Pendapatan Signifikan</h3>
                            </div>
                            <p className="text-sm text-gray-400 max-w-xs pl-6">
                                Kontribusi pendapatan tahun 2024 mencapai Rp38,25 Miliar.
                            </p>
                        </div>
                    </div>
                </div>
            </FadeInSection>
         </div>
      </section>

      {/* Services Section */}
      <section id="services" className="pt-24 pb-12 px-6 max-w-[1400px] mx-auto scroll-mt-20">
        <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
                <FadeInSection>
                    <h2 className="font-serif text-4xl mb-8">Layanan Kami</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <img src="service.jpg" className="w-full aspect-[4/5] object-cover" alt="Construction" />
                        <img src="service1.jpg" className="w-full aspect-[4/5] object-cover mt-12" alt="Meeting" />
                    </div>
                </FadeInSection>
            </div>
            
            <div className="md:col-span-8 flex flex-col justify-center">
                 <FadeInSection delay="200ms">
                    <p className="text-lg text-gray-500 mb-12 max-w-xl">
                        ArtBuild menyediakan solusi lengkap dari konsep hingga konstruksi, memastikan setiap ruang berfungsi optimal dan estetis.
                    </p>
                 </FadeInSection>
                 
                 <div className="space-y-0">
                    {[
                        { title: "Interior & Arsitektur Design", desc: "Menciptakan konsep visual dan tata ruang yang estetis, fungsional, dan sesuai dengan identitas klien." },
                        { title: "Konstruksi & Renovasi", desc: "Layanan pembangunan dari nol maupun peremajaan bangunan lama dengan standar konstruksi terbaik." },
                        { title: "Fitting Out Ruang Kantor", desc: "Solusi lengkap pengadaan interior kantor, partisi, hingga instalasi mekanikal & elektrikal." },
                        { title: "Penyusunan RAB & Penjadwalan", desc: "Perhitungan estimasi biaya yang akurat dan manajemen timeline proyek yang terukur." },
                        { title: "Detail Engineering Design (DED)", desc: "Dokumen perencanaan teknis mendetail sebagai acuan presisi dalam pelaksanaan konstruksi." },
                        { title: "Custom Furniture", desc: "Produksi furnitur kustom (built-in/loose) dengan material berkualitas tinggi sesuai desain." }
                    ].map((service, index) => (
                        <FadeInSection key={index} delay={`${index * 100}ms`}>
                            <div className="group flex flex-col py-6 border-b border-gray-200 cursor-pointer hover:bg-white hover:px-4 transition-all duration-300">
                                <div className="flex items-center justify-between w-full">
                                    <div className="flex items-center gap-6">
                                        <span className="text-gray-300 font-serif text-xl group-hover:text-black transition-colors">0{index + 1}</span>
                                        <h3 className="text-xl md:text-2xl font-light text-gray-800 group-hover:translate-x-2 transition-transform">{service.title}</h3>
                                    </div>
                                    <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" size={20} />
                                </div>
                                {/* Hidden text that appears on hover */}
                                <div className="max-h-0 overflow-hidden group-hover:max-h-24 transition-all duration-500 ease-in-out">
                                    <p className="text-sm text-gray-500 mt-4 ml-12 pl-1 border-l border-gray-300">
                                        {service.desc}
                                    </p>
                                </div>
                            </div>
                        </FadeInSection>
                    ))}
                 </div>
            </div>
        </div>
      </section>

      {/* Selected Projects (Grid) */}
      <section id="projects" className="py-20 bg-white scroll-mt-20">
        <div className="px-6 max-w-[1400px] mx-auto mb-8 flex justify-between items-end">
            <FadeInSection>
                <div>
                <h2 className="font-serif text-4xl mb-2">Proyek Terpilih</h2>
                <p className="text-sm text-gray-500 max-w-md">Kombinasi estetika dan fungsi dalam setiap karya.</p>
                </div>
            </FadeInSection>
            <div className="flex gap-2">
                <button className="p-3 border border-gray-200 hover:bg-black hover:text-white transition-colors"><ArrowLeft size={16}/></button>
                <button className="p-3 border border-gray-200 hover:bg-black hover:text-white transition-colors"><ArrowRight size={16}/></button>
            </div>
        </div>

        <FadeInSection delay="200ms">
            <div className="px-6 flex gap-6 overflow-x-auto pb-8 scrollbar-hide">
                {[
                    { img: "pgas.jpg", title: "Graha PGAS", loc: "Furniture Lt. 9-11" },
                    { img: "pertaminalub.jpg", title: "Pertamina Lubricants", loc: "Showroom Interior" },
                    { img: "bright.webp", title: "Bright Store Bintaro", loc: "Renovasi Store" },
                    { img: "sport.jpg", title: "Sport Center Udayana", loc: "Konstruksi Lapangan" },
                    { img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=600&q=80", title: "Kantor Pertamina NRE", loc: "Renovasi R. Komisaris" }
                ].map((project, idx) => (
                    <div key={idx} className="min-w-[300px] md:min-w-[400px] group cursor-pointer">
                        <div className="overflow-hidden mb-4">
                            <img src={project.img} alt={project.title} className="w-full h-[300px] object-cover transition-transform duration-700 group-hover:scale-110" />
                        </div>
                        <div className="flex justify-between items-start">
                            <div>
                                <span className="text-xs text-gray-400 uppercase tracking-widest block mb-1">0{idx+1}</span>
                                <h3 className="font-serif text-xl">{project.title}</h3>
                            </div>
                            <span className="text-xs text-gray-500 uppercase mt-1">{project.loc}</span>
                        </div>
                    </div>
                ))}
            </div>
        </FadeInSection>
        
        {/* NEW BUTTON FOR FULL PROJECT LIST */}
        <div className="mt-8 flex justify-center">
            <FadeInSection delay="300ms">
                <button 
                onClick={() => setShowProjectModal(true)}
                className="flex items-center gap-3 px-8 py-4 bg-white border border-gray-300 hover:bg-[#2A2A2A] hover:text-white hover:border-[#2A2A2A] transition-all duration-300 group shadow-sm"
                >
                <span className="text-xs uppercase tracking-[0.2em]">Lihat Daftar Lengkap Proyek</span>
                <List size={16} className="text-gray-400 group-hover:text-white transition-colors"/>
                </button>
            </FadeInSection>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-32 px-6 text-center bg-[#F9F8F6] scroll-mt-20">
        <FadeInSection>
            <p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-6">Mulai Proyek Anda</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 max-w-2xl mx-auto leading-tight">
                Siap mewujudkan ruang kerja atau bangunan impian Anda? <br/>
                <span className="text-gray-400">Tim profesional kami siap membantu.</span>
            </h2>
            <button 
                onClick={() => window.location.href = 'mailto:contact@artbuild.co.id'}
                className="bg-[#2A2A2A] text-white px-10 py-4 text-xs uppercase tracking-[0.2em] hover:bg-black transition-colors shadow-lg"
            >
                Hubungi Kami
            </button>
        </FadeInSection>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-20 pb-10 px-6 border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1">
                <div className="mb-6 cursor-pointer" onClick={() => scrollToSection('home')}>
                    <Logo className="h-12 w-auto" isWhiteMode={false} />
                </div>
                <p className="text-xs text-gray-500 leading-relaxed max-w-[200px] mb-6">
                    Layanan Design & Build profesional untuk renovasi, konstruksi, dan interior. Mitra terpercaya BUMN dan Swasta.
                </p>
                <div className="flex gap-4">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                        <Instagram size={18} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                        <Facebook size={18} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                        <Twitter size={18} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
                    </a>
                </div>
            </div>
            
            <div className="col-span-1">
                <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Perusahaan</h4>
                <ul className="space-y-3 text-sm text-gray-600">
                    <li onClick={() => scrollToSection('about')} className="hover:text-black cursor-pointer transition-colors">Tentang Kami</li>
                    <li onClick={() => scrollToSection('services')} className="hover:text-black cursor-pointer transition-colors">Layanan</li>
                    <li onClick={() => scrollToSection('projects')} className="hover:text-black cursor-pointer transition-colors">Proyek</li>
                    <li onClick={() => scrollToSection('contact')} className="hover:text-black cursor-pointer transition-colors">Kontak</li>
                </ul>
            </div>

            <div className="col-span-1">
                <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Kantor Pusat</h4>
                <div className="space-y-4 text-sm text-gray-600">
                    <div>
                        <p className="font-bold text-black mb-1">Alamat</p>
                        <p className="leading-relaxed">
                            Gedung ArtBuild Tower, Lt. 8<br/>
                            Jl. Jendral Sudirman Kav. XX<br/>
                            Jakarta Selatan, 12190
                        </p>
                    </div>
                    <div>
                        <p className="font-bold text-black mb-1">Telepon</p>
                        <p>(021) 5799-XXXX</p>
                    </div>
                </div>
            </div>

            <div className="col-span-1">
                 <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Newsletter</h4>
                 <p className="text-xs text-gray-400 mb-4">Dapatkan info terbaru tentang inovasi desain.</p>
                 <div className="flex border-b border-gray-200 pb-2">
                     <input type="email" placeholder="Alamat Email" className="w-full outline-none text-sm placeholder-gray-300" />
                     <button className="uppercase text-[10px] font-bold tracking-widest hover:text-gray-600">Gabung</button>
                 </div>
            </div>
        </div>

        <div className="max-w-[1400px] mx-auto pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest">
            <p>&copy; 2024 ArtBuild Design & Construction. All Rights Reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <span>Kebijakan Privasi</span>
                <span>Syarat Penggunaan</span>
            </div>
        </div>
      </footer>
    </div>
  );
}