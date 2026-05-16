import { motion } from 'motion/react';
import { 
  Instagram, 
  MapPin, 
  Clock, 
  Coffee, 
  ChevronRight, 
  Menu as MenuIcon, 
  X 
} from 'lucide-react';
import { useState } from 'react';

const MENU_ITEMS = [
  { name: "Kopi Susu Kotabaru", price: "Rp 25.000", image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800" },
  { name: "Americano", price: "Rp 20.000", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800" },
  { name: "Cafe Latte", price: "Rp 28.000", image: "/images/regenerated_image_1778748185777.png" },
  { name: "Matcha Latte", price: "Rp 30.000", image: "/images/regenerated_image_1778748186350.png" },
  { name: "Chocolate", price: "Rp 28.000", image: "/images/regenerated_image_1778748187070.png" },
  { name: "Manual Brew", price: "Rp 32.000", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800" },
  { name: "Croissant", price: "Rp 22.000", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800" },
  { name: "Pastry Duo", price: "Rp 35.000", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800" },
];

const ATMOSPHERE_IMAGES = [
  "/images/regenerated_image_1778748194541.jpg",
  "/images/regenerated_image_1778748192948.jpg",
  "/images/regenerated_image_1778748189431.jpg",
  "/images/regenerated_image_1778748187567.jpg",
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  whileInView: { 
    transition: { staggerChildren: 0.1 }
  },
  viewport: { once: true }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-brand-brown/20">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass px-4 md:px-10 py-3 md:py-4 flex justify-between items-center max-w-7xl mx-auto mt-2 md:mt-4 rounded-full">
        <div className="flex items-center gap-2 md:gap-3">
          <img 
            src="/images/regenerated_image_1778748179488.jpg" 
            alt="Kafe Kotabaru" 
            className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover bg-brand-brown/10"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=KK&background=8B5E3C&color=fff';
            }}
          />
          <span className="font-display font-semibold text-base md:text-lg tracking-tight">Kafe Kotabaru</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#tentang" className="hover:text-brand-brown transition-colors">Tentang</a>
          <a href="#menu" className="hover:text-brand-brown transition-colors">Menu</a>
          <a href="#suasana" className="hover:text-brand-brown transition-colors">Suasana</a>
          <a href="#lokasi" className="hover:text-brand-brown transition-colors">Kontak</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="https://www.instagram.com/kafekotabaru" target="_blank" className="p-2 hover:bg-brand-brown/10 rounded-full transition-colors">
            <Instagram size={20} />
          </a>
          <a href="https://maps.app.goo.gl/8UacsMGpoNLDTmXPA" target="_blank" className="bg-brand-dark text-white px-5 py-2 rounded-full text-sm hover:bg-brand-brown transition-colors">
            Cari Lokasi
          </a>
        </div>

        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-brand-cream/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
        >
          <a href="#tentang" onClick={() => setIsMenuOpen(false)} className="text-2xl font-display font-medium">Tentang</a>
          <a href="#menu" onClick={() => setIsMenuOpen(false)} className="text-2xl font-display font-medium">Menu</a>
          <a href="#suasana" onClick={() => setIsMenuOpen(false)} className="text-2xl font-display font-medium">Suasana</a>
          <a href="#lokasi" onClick={() => setIsMenuOpen(false)} className="text-2xl font-display font-medium">Kontak</a>
          <div className="flex gap-6 mt-4">
            <a href="https://www.instagram.com/kafekotabaru" target="_blank" className="p-4 bg-white rounded-full shadow-sm"><Instagram /></a>
            <a href="https://maps.app.goo.gl/8UacsMGpoNLDTmXPA" target="_blank" className="p-4 bg-brand-dark text-white rounded-full shadow-sm"><MapPin /></a>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative pt-32 md:pt-40 pb-12 md:pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center lg:text-left"
          >
            <span className="inline-block px-4 py-1 bg-brand-brown/10 text-brand-brown rounded-full text-[10px] md:text-xs font-semibold tracking-widest uppercase mb-4 md:mb-6">
              New Spot in Town
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-display font-semibold leading-[0.9] tracking-tight mb-6 md:mb-8">
              Kafe <br className="hidden sm:block" /> 
              <span className="text-brand-brown">Kotabaru</span>
            </h1>
            <p className="text-brand-serif italic text-xl md:text-3xl text-brand-dark/70 mb-6 md:mb-8 text-pretty">
              “Where time slows and moments matter”
            </p>
            <p className="text-base md:text-lg text-[#051101] max-w-md mx-auto lg:mx-0 leading-relaxed mb-8 md:mb-10 text-balance">
              Sebuah sudut tenang di tengah kota. Ruang estetik yang dirancang agar Anda bisa bernafas lebih pelan sejenak, ditemani harum biji kopi pilihan dan suasana yang hangat.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a href="https://maps.app.goo.gl/8UacsMGpoNLDTmXPA" target="_blank" className="bg-brand-dark text-white px-6 md:px-8 py-3 md:py-4 rounded-full flex items-center gap-2 hover:bg-brand-brown transition-all group text-sm md:text-base">
                Lihat Lokasi <MapPin size={18} className="group-hover:translate-y-[-2px] transition-transform" />
              </a>
              <a href="https://www.instagram.com/kafekotabaru" target="_blank" className="border border-brand-dark/20 px-6 md:px-8 py-3 md:py-4 rounded-full flex items-center gap-2 hover:bg-brand-bone transition-all text-sm md:text-base">
                Cek Instagram <Instagram size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[400px] sm:h-[500px] md:h-[600px] rounded-[30px] md:rounded-[40px] overflow-hidden group shadow-2xl"
          >
            <img 
              src="/images/regenerated_image_1778748180245.jpg" 
              alt="Atmosphere" 
              className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 p-3 sm:p-4 md:p-6 glass rounded-2xl md:rounded-3xl"
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-brown rounded-lg text-white shadow-lg border border-white/20">
                    <Clock size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-brand-brown leading-none mb-1">Jam Operasional</p>
                    <p className="text-xs font-display font-semibold leading-none">Buka Setiap Hari</p>
                  </div>
                </div>
                
                <div className="hidden sm:block w-px h-6 bg-brand-dark/10" />

                <div className="flex flex-row items-center gap-6 sm:gap-8 justify-center w-full sm:w-auto">
                  <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
                    <p className="text-[9px] md:text-[10px] uppercase tracking-tighter font-bold opacity-40">Weekday</p>
                    <p className="text-[10px] md:text-[11px] font-medium border-t sm:border-t-0 sm:border-l border-brand-dark/10 pt-1 sm:pt-0 sm:pl-3">08:30 — 23:00</p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
                    <p className="text-[9px] md:text-[10px] uppercase tracking-tighter font-bold opacity-40">Weekend</p>
                    <p className="text-[10px] md:text-[11px] font-medium border-t sm:border-t-0 sm:border-l border-brand-dark/10 pt-1 sm:pt-0 sm:pl-3">09:00 — 23:00</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Character */}
        <motion.img 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 1.2,
            repeat: Infinity,
            repeatType: 'mirror',
            duration: 3
          }}
          src="kotabaru2.png"
          alt="Kotabaru Character"
          className="absolute -bottom-10 -right-10 w-40 md:w-60 opacity-20 pointer-events-none md:opacity-40"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </section>

      {/* Tentang Kami Section */}
      <section id="tentang" className="py-16 md:py-24 px-6 bg-brand-bone">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div {...fadeIn} className="order-2 md:order-1">
            <div className="aspect-[4/5] rounded-[40px] md:rounded-[60px] overflow-hidden shadow-xl">
              <img 
                src="/images/regenerated_image_1778748183116.jpg" 
                alt="Coffee shop vibe" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div {...fadeIn} className="order-1 md:order-2 space-y-6 md:space-y-8">
            <div className="w-12 h-1 bg-brand-brown/30" />
            <h2 className="text-3xl md:text-5xl font-display font-semibold tracking-tight leading-tight">Kisah Sederhana <br /> di Balik Kotabaru</h2>
            <p className="text-base md:text-lg text-brand-dark/70 leading-relaxed text-pretty">
              Banyak orang bilang, dunia berputar terlalu cepat. Di Kafe Kotabaru, kami ingin menjadi pengecualian. Kami hadir sebagai tempat sederhana yang hangat, di mana Anda bisa duduk, menyesap kopi, dan lupa sejenak dengan hiruk-pikuk di luar sana.
            </p>
            <p className="text-base md:text-lg text-brand-dark/70 leading-relaxed text-pretty">
              Kotabaru adalah tentang kenyamanan—seperti rumah sendiri, namun dengan harum kopi yang jauh lebih nikmat. Cocok untuk Anda yang ingin menyelesaikan tugas, ngobrol santai bareng teman, atau sekadar ingin sendiri menikmati buku favorit.
            </p>
            <div className="pt-4">
              <div className="flex items-center gap-4 text-brand-brown">
                <div className="w-10 h-10 rounded-full bg-brand-brown/10 flex items-center justify-center shrink-0">
                  <Coffee size={20} />
                </div>
                <span className="font-medium text-sm md:text-base">Handcrafted with care and passion</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Favorit Section */}
      <section id="menu" className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
        <motion.div {...fadeIn} className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
          <h2 className="text-3xl md:text-5xl font-display font-semibold tracking-tight">Menu Favorit</h2>
          <p className="text-brand-dark/50 italic font-serif text-lg md:text-xl">Dibuat khusus untuk menemani harimu</p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
        >
          {MENU_ITEMS.map((item, idx) => (
            <motion.div 
              key={idx}
              variants={fadeIn}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="aspect-square rounded-[24px] md:rounded-[32px] overflow-hidden mb-3 md:mb-4 shadow-sm bg-brand-bone group-hover:shadow-xl transition-all duration-300">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="font-display font-medium text-base md:text-lg leading-tight mb-1">{item.name}</h3>
              <p className="text-brand-brown text-xs md:text-sm font-medium">Mulai dari {item.price}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Suasana Kafe Section */}
      <section id="suasana" className="py-24 px-6 bg-brand-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl md:text-6xl font-display font-semibold tracking-tight mb-6">Lebih dari <span className="text-brand-brown">Sekadar Ruang.</span></h2>
              <p className="text-white/60 text-lg leading-relaxed max-w-md">
                Kami merancang setiap sudut Kafe Kotabaru agar terasa hangat, tenang, dan estetik. Karena kami tahu, momen terbaik seringkali terjadi di tempat yang paling nyaman.
              </p>
            </motion.div>
            <motion.div {...fadeIn} className="hidden md:flex justify-end">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 text-center">
                  <h4 className="text-3xl font-display font-semibold text-brand-brown">100%</h4>
                  <p className="text-xs text-white/40 uppercase tracking-widest mt-2">Cozy Vibe</p>
                </div>
                <div className="bg-white/5 p-8 rounded-[32px] border border-white/10 text-center">
                  <h4 className="text-3xl font-display font-semibold text-brand-brown">High</h4>
                  <p className="text-xs text-white/40 uppercase tracking-widest mt-2">Productivity</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            {ATMOSPHERE_IMAGES.map((img, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                className={`rounded-[40px] overflow-hidden h-[400px] ${idx % 2 === 1 ? 'md:translate-y-12' : ''}`}
              >
                <img src={img} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lokasi & Instagram Section */}
      <section id="lokasi" className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Location */}
          <motion.div 
            {...fadeIn}
            className="p-8 md:p-12 rounded-[40px] md:rounded-[50px] bg-brand-olive text-white flex flex-col justify-between items-start min-h-[400px]"
          >
            <div>
              <MapPin size={40} className="mb-6 md:mb-8 text-brand-cream/40" />
              <h3 className="text-2xl md:text-4xl font-display font-semibold mb-4 md:mb-6 leading-tight">Mampir Sebentar?</h3>
              <p className="text-brand-cream/70 text-base md:text-lg mb-8 leading-relaxed max-w-sm">
                Kunjungi kami dan temukan momen santai terbaikmu di Kafe Kotabaru. Kami tak sabar menyambut Anda.
              </p>
            </div>
            <a 
              href="https://maps.app.goo.gl/8UacsMGpoNLDTmXPA" 
              target="_blank"
              className="bg-brand-cream text-brand-dark px-8 md:px-10 py-4 md:py-5 rounded-full font-semibold flex items-center gap-3 hover:translate-x-2 transition-transform text-sm md:text-base"
            >
              Dapatkan Arah G-Maps <ChevronRight size={20} />
            </a>
          </motion.div>

          {/* Instagram */}
          <motion.div 
            {...fadeIn}
            className="p-8 md:p-12 rounded-[40px] md:rounded-[50px] bg-brand-bone border border-brand-dark/5 flex flex-col justify-between items-start min-h-[400px]"
          >
            <div>
              <Instagram size={40} className="mb-6 md:mb-8 text-brand-brown/40" />
              <h3 className="text-2xl md:text-4xl font-display font-semibold mb-4 md:mb-6 leading-tight">Jadi Bagian dari Kotabaru</h3>
              <p className="text-brand-dark/60 text-base md:text-lg mb-8 leading-relaxed max-w-sm">
                Ikuti keseruan harian kami, update promo spesial, dan berbagi momen favorit Anda di instagram.
              </p>
            </div>
            <a 
              href="https://www.instagram.com/kafekotabaru" 
              target="_blank"
              className="border-2 border-brand-olive text-brand-olive px-8 md:px-10 py-4 md:py-5 rounded-full font-semibold flex items-center gap-3 hover:bg-brand-olive hover:text-white transition-all text-sm md:text-base"
            >
              Ikuti Kami di Instagram <Instagram size={20} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-bone border-t border-brand-dark/5 pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-3 mb-8">
                <img src="/images/regenerated_image_1778748179488.jpg" alt="Logo" className="w-12 h-12 rounded-xl object-cover bg-brand-brown/20" />
                <span className="font-display font-bold text-2xl tracking-tighter">Kafe Kotabaru</span>
              </div>
              <p className="font-serif italic text-2xl opacity-60">"Where time slows and moments matter"</p>
              <div className="flex gap-4">
                <Instagram className="opacity-40 hover:opacity-100 cursor-pointer" />
                <Coffee className="opacity-40 hover:opacity-100 cursor-pointer" />
                <MapPin className="opacity-40 hover:opacity-100 cursor-pointer" />
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-6">Navigation</h4>
              <ul className="space-y-3 text-brand-dark/60 font-medium">
                <li><a href="#tentang" className="hover:text-brand-brown">Tentang</a></li>
                <li><a href="#menu" className="hover:text-brand-brown">Menu</a></li>
                <li><a href="#suasana" className="hover:text-brand-brown">Suasana</a></li>
                <li><a href="#lokasi" className="hover:text-brand-brown">Peta Lokasi</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-6">Contact</h4>
              <ul className="space-y-3 text-brand-dark/60 font-medium">
                <li>kotabaru.kafe@gmail.com</li>
                <li>+62 (021) 1234-5678</li>
                <li>@kafekotabaru</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-brand-dark/5 gap-4">
            <p className="text-sm opacity-40">© 2024 Kafe Kotabaru. All rights reserved.</p>
            <p className="text-sm opacity-40">Crafted with coffee & love.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

