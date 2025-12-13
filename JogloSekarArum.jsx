import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Menu, X, Check, Hammer, Truck, Home, Star, ChevronRight, Info } from 'lucide-react';

// --- PANDUAN GAMBAR ---
// Kami mengambil gambar dari dokumen yang Anda unggah: "Spek joglo bahan kayu jati Joglo Sekar Arum .pdf".
// Anda dapat mengganti path di bawah ini dengan URL gambar Anda yang lain jika diperlukan.
const IMAGE_HERO_SPEC = 'uploaded:Spek joglo bahan kayu jati Joglo Sekar Arum .pdf:Image 1';
const IMAGE_GALERI_2 = 'uploaded:Spek joglo bahan kayu jati Joglo Sekar Arum .pdf:Image 2';
const IMAGE_GALERI_3 = 'uploaded:Spek joglo bahan kayu jati Joglo Sekar Arum .pdf:Image 3';
const IMAGE_GALERI_4 = 'uploaded:Spek joglo bahan kayu jati Joglo Sekar Arum .pdf:Image 4';


const JogloSekarArum = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('kaltim'); // 'kaltim' or 'jawa'

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const phoneNumber = "6285227600408";
  
  // Menentukan teks wilayah berdasarkan tab aktif (DIBUTUHKAN UNTUK DISPLAY HARGA)
  const regionText = activeTab === 'kaltim' ? 'Kalimantan Timur' : 'Jawa Tengah';
  
  // Tautan WhatsApp STATIS sesuai permintaan:
  // Pesan: Halo saya tertarik dengan produk Anda. Saya ingin membeli Jasa pembuatan Rumah Joglo anda
  const whatsappUrl = "https://wa.me/6285227600408?text=Halo%20saya%20tertarik%20dengan%20produk%20Anda.%20Saya%20ingin%20membeli%20Jasa%20pembuatan%20Rumah%20Joglo%20anda";

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  // Handler untuk menyembunyikan gambar jika gagal dimuat, agar tata letak tidak rusak
  const handleImageError = (e) => {
    e.target.style.display = 'none';
  };

  return (
    <div className="font-sans text-stone-800 bg-stone-50 overflow-x-hidden">
      
      {/* --- NAVBAR --- */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
             {/* Logo Placeholder */}
            <div className="w-10 h-10 bg-amber-700 rounded-sm flex items-center justify-center text-white font-serif font-bold text-xl">
              S
            </div>
            <div>
              <h1 className={`font-serif font-bold text-xl tracking-wide ${scrolled ? 'text-amber-900' : 'text-white'}`}>
                JOGLO SEKAR ARUM
              </h1>
              {/* Tagline */}
              <p className={`text-xs tracking-widest uppercase ${scrolled ? 'text-stone-600' : 'text-stone-200'}`}>
                SPESIALIS JASA PEMBUATAN RUMAH JOGLO KAYU JATI ASLI
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {['Beranda', 'Spesifikasi', 'Harga', 'Galeri', 'Kontak'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium tracking-wide uppercase hover:text-amber-600 transition-colors ${scrolled ? 'text-stone-700' : 'text-white/90'}`}
              >
                {item}
              </button>
            ))}
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-700 hover:bg-amber-800 text-white px-5 py-2 rounded-full text-sm font-bold transition-transform hover:scale-105 flex items-center gap-2 shadow-lg"
            >
              <Phone size={16} />
              ORDER NOW
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden ${scrolled ? 'text-stone-800' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white absolute w-full shadow-xl border-t border-stone-100">
            <div className="flex flex-col p-6 space-y-4">
              {['Beranda', 'Spesifikasi', 'Harga', 'Galeri', 'Kontak'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-stone-700 font-medium py-2 border-b border-stone-100"
                >
                  {item}
                </button>
              ))}
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-700 text-white text-center py-3 rounded-lg font-bold"
              >
                Hubungi Kami via WhatsApp
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="beranda" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Placeholder with Overlay */}
        <div className="absolute inset-0 z-0 bg-stone-900">
            <img 
                src={IMAGE_HERO_SPEC} // Menggunakan Gambar 1
                alt="Joglo House Background" 
                className="w-full h-full object-cover opacity-60"
                onError={handleImageError} // Penanganan Error Gambar
            />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-stone-900/90"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center pt-20">
          <div className="inline-block bg-amber-600/20 backdrop-blur-sm border border-amber-500/30 text-amber-200 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in-up">
            Layanan Jawa & Kalimantan Timur
          </div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Kemewahan Klasik <br/> <span className="text-amber-500">Rumah Joglo Jati</span>
          </h1>
          <p className="text-stone-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Hadirkan nuansa keraton Jawa yang gagah dan elegan di hunian Anda. Struktur kayu jati asli tanpa dinding, kokoh, dan penuh nilai seni.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl hover:shadow-amber-900/50 flex items-center justify-center gap-2"
            >
              <Truck size={20} />
              Pesan Sekarang (Free Ongkir Kaltim)
            </a>
            <button 
              onClick={() => scrollToSection('spesifikasi')}
              className="w-full md:w-auto bg-transparent border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              Lihat Spesifikasi
            </button>
          </div>
        </div>
      </section>

      {/* --- KEUNGGULAN --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard 
              icon={<Star className="text-amber-600" size={32} />}
              title="Kayu Jati Asli"
              description="Menggunakan bahan full kayu jati berkualitas dengan finishing Mowilex & Clear Sending yang halus dan mengkilap."
            />
            <FeatureCard 
              icon={<Hammer className="text-amber-600" size={32} />}
              title="Konstruksi Kokoh"
              description="Soko Guru besar 20x20cm, struktur pasak tradisional yang presisi, dan tumpangsari bertingkat yang megah."
            />
            <FeatureCard 
              icon={<Truck className="text-amber-600" size={32} />}
              title="Terima Beres"
              description="Harga sudah termasuk pengiriman dan pemasangan di lokasi (Jawa & Kalimantan Timur). Tanpa biaya tersembunyi."
            />
          </div>
        </div>
      </section>

      {/* --- SPESIFIKASI DETAIL (TABULAR) --- */}
      <section id="spesifikasi" className="py-24 bg-stone-100 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-stone-900 mb-4">Spesifikasi Teknis</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-stone-600 max-w-2xl mx-auto">
              Detail ukuran dan material untuk Joglo standar Pendopo (Tanpa Dinding). Kami mengutamakan transparansi kualitas.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
            {/* Visual Side */}
            <div className="lg:w-1/3 bg-stone-800 relative min-h-[300px] lg:min-h-full">
               <img 
                src={IMAGE_HERO_SPEC} // Menggunakan Gambar 1
                alt="Detail Tumpangsari" 
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                onError={handleImageError} // Penanganan Error Gambar
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/60 p-6 backdrop-blur-sm mx-6 border-l-4 border-amber-500">
                    <h3 className="text-white text-2xl font-serif font-bold mb-2">Joglo Sekar Arum</h3>
                    <p className="text-amber-200">Kualitas Jati Premium</p>
                  </div>
               </div>
            </div>

            {/* Data Side */}
            <div className="lg:w-2/3 p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                <div>
                  <h3 className="text-amber-700 font-bold uppercase tracking-wider mb-4 border-b pb-2">Dimensi Utama</h3>
                  <ul className="space-y-3">
                    <SpecItem label="Luas Dalam" value="8 x 9 Meter" />
                    <SpecItem label="Luas Luar (Jatuh Air)" value="11 x 10 Meter" />
                    <SpecItem label="Soko Guru (Tengah)" value="20 x 20 x 400 cm" highlight />
                    <SpecItem label="Soko Peracik" value="16 x 16 x 300 cm" />
                  </ul>
                </div>

                <div>
                  <h3 className="text-amber-700 font-bold uppercase tracking-wider mb-4 border-b pb-2">Detail Atap & Ukiran</h3>
                  <ul className="space-y-3">
                    <SpecItem label="Tumpangsari Dalam" value="7 Tingkat" highlight />
                    <SpecItem label="Tumpangsari Luar" value="3 Tingkat" />
                    <SpecItem label="Plafon" value="Full Kayu Jati" />
                    <SpecItem label="Penutup Atap" value="Genteng Kodok" />
                  </ul>
                </div>

                <div className="md:col-span-2">
                  <h3 className="text-amber-700 font-bold uppercase tracking-wider mb-4 border-b pb-2">Struktur Balok</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-stone-50 p-3 rounded border border-stone-200">
                        <span className="block text-xs text-stone-500">Blandar</span>
                        <span className="font-bold text-stone-800">16x14 cm</span>
                    </div>
                    <div className="bg-stone-50 p-3 rounded border border-stone-200">
                        <span className="block text-xs text-stone-500">Sunduk</span>
                        <span className="font-bold text-stone-800">20x16 cm</span>
                    </div>
                    <div className="bg-stone-50 p-3 rounded border border-stone-200">
                        <span className="block text-xs text-stone-500">Sabuk</span>
                        <span className="font-bold text-stone-800">6x16 cm</span>
                    </div>
                    <div className="bg-stone-50 p-3 rounded border border-stone-200">
                        <span className="block text-xs text-stone-500">Umpak</span>
                        <span className="font-bold text-stone-800">16 Batu Candi</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-stone-100 flex items-start gap-3">
                 <Info className="text-amber-600 shrink-0 mt-1" size={20} />
                 <p className="text-sm text-stone-600 italic">
                   Catatan: Spesifikasi dinding dapat dipesan secara custom (full kayu, kombinasi, atau tembok). Kami juga melayani permintaan "Terima Kunci".
                 </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- HARGA SECTION --- */}
      <section id="harga" className="py-20 bg-stone-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-white mb-4">Daftar Harga</h2>
            <p className="text-stone-400">Harga transparan, sudah termasuk pengiriman dan instalasi.</p>
            
            {/* Region Toggle */}
            <div className="flex justify-center mt-8">
              <div className="bg-stone-800 p-1 rounded-full flex">
                <button 
                  onClick={() => setActiveTab('kaltim')}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'kaltim' ? 'bg-amber-600 text-white shadow-lg' : 'text-stone-400 hover:text-white'}`}
                >
                  Area Kalimantan Timur
                </button>
                <button 
                  onClick={() => setActiveTab('jawa')}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'jawa' ? 'bg-amber-600 text-white shadow-lg' : 'text-stone-400 hover:text-white'}`}
                >
                  Area Jawa
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-8 max-w-5xl mx-auto">
             {/* Card 1: Polos */}
             <PriceCard 
                title="Joglo Polos"
                price={activeTab === 'kaltim' ? "Rp 330.000.000" : "Rp 165.000.000"} 
                features={[
                    "Struktur Kayu Jati Solid",
                    "Tanpa Ukiran (Minimalis)",
                    "Soko Guru 20cm",
                    `Free Ongkir ${activeTab === 'kaltim' ? 'Kalimantan Timur' : 'Jawa'}`,
                    "Free Jasa Pasang",
                    "Finishing Mowilex"
                ]}
                isBestValue={false}
                whatsappUrl={whatsappUrl}
                region={activeTab}
             />

             {/* Card 2: Ukir */}
             <PriceCard 
                title="Joglo Full Ukir"
                price={activeTab === 'kaltim' ? "Rp 380.000.000" : "Rp 185.000.000"} 
                features={[
                    "Struktur Kayu Jati Solid",
                    "Full Ukiran Khas Jawa Mewah",
                    "Soko Guru 20cm",
                    `Free Ongkir ${activeTab === 'kaltim' ? 'Kalimantan Timur' : 'Jawa'}`,
                    "Free Jasa Pasang",
                    "Finishing Halus Mengkilap"
                ]}
                isBestValue={true}
                whatsappUrl={whatsappUrl}
                region={activeTab}
             />
          </div>
          
          <div className="text-center mt-12 text-stone-500 text-sm">
            <p>*Harga dapat berubah sewaktu-waktu menyesuaikan harga bahan baku kayu.</p>
            <p>*Untuk ukuran custom atau penambahan dinding, silakan hubungi kami untuk negosiasi.</p>
          </div>
        </div>
      </section>

      {/* --- GALERI --- */}
      <section id="galeri" className="py-20 bg-white">
        <div className="container mx-auto px-6">
            <h2 className="font-serif text-3xl font-bold text-stone-900 mb-10 text-center">Galeri Proyek</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:auto-rows-[200px]">
                {/* Simulated Masonry using standard grid with diverse spans */}
                <div className="col-span-2 row-span-2 rounded-xl overflow-hidden group relative bg-stone-200">
                    <img 
                        src={IMAGE_HERO_SPEC} // Gambar 1 (Paling besar)
                        alt="Contoh Proyek Joglo" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        onError={handleImageError} // Penanganan Error Gambar
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold">Tampak Depan</div>
                </div>
                <div className="col-span-1 row-span-1 rounded-xl overflow-hidden group relative bg-stone-200">
                    <img 
                        src={IMAGE_GALERI_2} // Gambar 2
                        alt="Contoh Proyek Joglo" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={handleImageError} // Penanganan Error Gambar
                    />
                </div>
                <div className="col-span-1 row-span-1 rounded-xl overflow-hidden group relative bg-stone-200">
                    <img 
                        src={IMAGE_GALERI_3} // Gambar 3
                        alt="Contoh Proyek Joglo" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        onError={handleImageError} // Penanganan Error Gambar
                    />
                </div>
                 <div className="col-span-1 row-span-1 rounded-xl overflow-hidden group relative bg-stone-200">
                    <img 
                        src={IMAGE_GALERI_4} // Gambar 4
                        alt="Contoh Proyek Joglo" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        onError={handleImageError} // Penanganan Error Gambar
                    />
                </div>
                 <div className="col-span-1 row-span-1 rounded-xl overflow-hidden group relative bg-stone-200">
                    <img 
                        src={IMAGE_HERO_SPEC} // Gambar 1 (Ulangi untuk mengisi slot)
                        alt="Contoh Proyek Joglo" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        onError={handleImageError} // Penanganan Error Gambar
                    />
                </div>
            </div>
        </div>
      </section>

      {/* --- CONTACT / FOOTER --- */}
      <section id="kontak" className="bg-stone-100 border-t border-stone-200">
        <div className="container mx-auto px-6 py-16">
            <div className="flex flex-col md:flex-row justify-between gap-12">
                <div className="md:w-1/2">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 bg-amber-700 rounded-sm flex items-center justify-center text-white font-serif font-bold">S</div>
                        <h2 className="font-serif text-2xl font-bold text-stone-900">Jasa Sekar Arum</h2>
                    </div>
                    <p className="text-stone-600 mb-6 leading-relaxed">
                        Kami adalah pengrajin spesialis rumah Joglo Jawa dengan pengalaman panjang. Melayani pembuatan pendopo, rumah hunian, villa, dan mushola berbahan kayu jati asli.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <MapPin className="text-amber-600 mt-1" size={20} />
                            <div>
                                <p className="font-bold text-stone-800">Workshop & Kantor:</p>
                                <p className="text-stone-600">Jawa Tengah (Siap kirim ke seluruh Indonesia terutama Kaltim & Lampung)</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="text-amber-600" size={20} />
                            <p className="font-bold text-stone-800 text-lg">0852-2760-0408</p>
                        </div>
                    </div>
                </div>

                <div className="md:w-1/2 bg-white p-8 rounded-xl shadow-lg border border-stone-200">
                    <h3 className="font-bold text-xl mb-4 text-stone-900">Mengapa Memilih Kami?</h3>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-2 text-stone-700"><Check size={18} className="text-green-600"/> Amanah & Terpercaya</li>
                        <li className="flex items-center gap-2 text-stone-700"><Check size={18} className="text-green-600"/> Kayu Jati Berkualitas</li>
                        <li className="flex items-center gap-2 text-stone-700"><Check size={18} className="text-green-600"/> Pengerjaan Rapi & Halus</li>
                        <li className="flex items-center gap-2 text-stone-700"><Check size={18} className="text-green-600"/> Harga Langsung Pengrajin</li>
                    </ul>
                    <a 
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 block w-full bg-green-600 hover:bg-green-700 text-white text-center py-4 rounded-lg font-bold transition-all shadow-lg hover:shadow-green-900/30"
                    >
                        Hubungi via WhatsApp
                    </a>
                </div>
            </div>
        </div>
        <div className="bg-stone-900 py-6 text-center text-stone-500 text-sm">
            <p>&copy; 2024 CV. Joglo Sekar Arum. All rights reserved.</p>
        </div>
      </section>

      {/* Floating WA Button */}
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl z-50 transition-transform hover:scale-110 animate-bounce-slow"
        aria-label="Chat WhatsApp"
      >
        <Phone size={28} />
      </a>

    </div>
  );
};

// --- SUB-COMPONENTS ---

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-stone-50 p-8 rounded-xl border border-stone-100 hover:shadow-lg transition-shadow text-center group">
    <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform">
        {icon}
    </div>
    <h3 className="text-xl font-bold text-stone-800 mb-3 font-serif">{title}</h3>
    <p className="text-stone-600 leading-relaxed">{description}</p>
  </div>
);

const SpecItem = ({ label, value, highlight = false }) => (
  <li className={`flex justify-between items-center py-2 border-b border-stone-100 ${highlight ? 'bg-amber-50 px-2 rounded -mx-2' : ''}`}>
    <span className="text-stone-600">{label}</span>
    <span className={`font-bold ${highlight ? 'text-amber-700' : 'text-stone-800'}`}>{value}</span>
  </li>
);

const PriceCard = ({ title, price, features, isBestValue, whatsappUrl, region }) => (
  <div className={`relative bg-stone-800 rounded-2xl p-8 border ${isBestValue ? 'border-amber-500 shadow-2xl shadow-amber-900/20 scale-105 z-10' : 'border-stone-700'} flex flex-col`}>
    {isBestValue && (
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
        Paling Laris
      </div>
    )}
    <h3 className="text-2xl font-serif font-bold text-white mb-2">{title}</h3>
    <p className="text-stone-400 text-sm mb-6">Cocok untuk hunian klasik & mewah</p>
    
    <div className="mb-8">
      <span className="text-3xl lg:text-4xl font-bold text-amber-500">{price}</span>
      <span className="block text-xs text-stone-500 mt-2">Harga {region === 'kaltim' ? 'Kalimantan Timur' : 'Jawa Tengah'}</span>
    </div>

    <ul className="space-y-4 mb-8 flex-1">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-start gap-3 text-stone-300 text-sm">
          <Check size={16} className="text-amber-500 mt-0.5 shrink-0" />
          {feature}
        </li>
      ))}
    </ul>

    <a 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`block w-full text-center py-3 rounded-lg font-bold transition-all ${isBestValue ? 'bg-amber-600 hover:bg-amber-700 text-white' : 'bg-stone-700 hover:bg-stone-600 text-white'}`}
    >
      Pesan Sekarang
    </a>
  </div>
);

export default JogloSekarArum;