import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Instagram, Facebook, Star, ChevronDown, MessageCircle, Menu as MenuIcon, X, Music, Utensils, Coffee } from 'lucide-react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

const WHATSAPP_NUMBER = "905555555555";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Merhaba,%20s%C4%B1ra%20gecesi%20rezervasyonu%20i%C3%A7in%20bilgi%20almak%20istiyorum.`;

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerBg = isScrolled || !isHome 
    ? 'bg-urfa-dark/95 backdrop-blur-sm text-urfa-light py-3 shadow-md' 
    : 'bg-transparent text-urfa-light py-5';

  const navLinks = [
    { href: '/#deneyim', label: 'Deneyim' },
    { href: '/#menu', label: 'Menü' },
    { href: '/#galeri', label: 'Galeri' },
    { href: '/#yorumlar', label: 'Yorumlar' },
    { href: '/#sss', label: 'S.S.S.' },
    { href: '/blog', label: 'Blog', isRouterLink: true },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-urfa-gold flex items-center justify-center text-urfa-dark font-serif font-bold text-xl">
            U
          </div>
          <span className="font-serif font-bold text-xl tracking-wide">Urfa Sıra Gecesi</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wider uppercase">
          {navLinks.map((link) => (
            link.isRouterLink ? (
              <Link key={link.label} to={link.href} className="hover:text-urfa-gold transition-colors">{link.label}</Link>
            ) : (
              <a key={link.label} href={link.href} className="hover:text-urfa-gold transition-colors">{link.label}</a>
            )
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-urfa-gold text-urfa-dark px-5 py-2 rounded-full font-semibold hover:bg-white transition-colors">
            <MessageCircle size={18} />
            <span>Rezervasyon</span>
          </a>
        </div>

        <button className="md:hidden text-urfa-gold" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-urfa-dark text-urfa-light border-t border-urfa-gold/20 overflow-hidden"
          >
            <div className="flex flex-col px-4 py-6 gap-4">
              {navLinks.map((link) => (
                link.isRouterLink ? (
                  <Link key={link.label} to={link.href} onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif border-b border-urfa-gold/10 pb-2">{link.label}</Link>
                ) : (
                  <a key={link.label} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif border-b border-urfa-gold/10 pb-2">{link.label}</a>
                )
              ))}
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-urfa-gold text-urfa-dark px-5 py-3 rounded-md font-semibold mt-4">
                <MessageCircle size={20} />
                <span>Hemen Rezervasyon Yap</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/urfa-hero/1920/1080" 
          alt="Urfa Sıra Gecesi" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-urfa-dark/80 via-urfa-dark/60 to-urfa-dark/90"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-urfa-gold"></div>
            <span className="text-urfa-gold font-serif italic tracking-widest uppercase text-sm">Şanlıurfa'nın Kalbinde</span>
            <div className="h-[1px] w-12 bg-urfa-gold"></div>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-urfa-light mb-6 leading-tight">
            Gerçek <span className="text-urfa-gold">Sıra Gecesi</span> Deneyimi
          </h1>
          <p className="text-lg md:text-xl text-urfa-light/80 mb-10 font-light max-w-2xl mx-auto">
            Tarihi atmosferde, eşsiz yöresel lezzetler ve ruhunuza dokunacak unutulmaz türküler eşliğinde otantik bir Şanlıurfa gecesi yaşayın.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-urfa-gold text-urfa-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <MessageCircle size={24} />
              WhatsApp'tan Rezervasyon
            </a>
            <a 
              href="#deneyim" 
              className="px-8 py-4 rounded-full font-bold text-lg text-urfa-light border border-urfa-light/30 hover:bg-urfa-light/10 transition-all w-full sm:w-auto justify-center flex"
            >
              Daha Fazla Bilgi
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a href="#deneyim" className="text-urfa-light/50 hover:text-urfa-gold transition-colors">
          <ChevronDown size={40} strokeWidth={1} />
        </a>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDIwIDgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEwIDhMMCAwaDIwTDEwIDh6IiBmaWxsPSIjRkRGQkY3Ii8+PC9zdmc+')] bg-repeat-x z-20"></div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="deneyim" className="py-24 bg-urfa-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 border-2 border-urfa-red/20 rounded-t-full rounded-b-md transform -rotate-3"></div>
            <img 
              src="https://picsum.photos/seed/urfa-exp/800/1000" 
              alt="Sıra Gecesi Ekibi" 
              className="relative rounded-t-full rounded-b-md shadow-2xl object-cover w-full aspect-[4/5]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 bg-urfa-dark text-urfa-gold p-6 rounded-full w-32 h-32 flex items-center justify-center flex-col shadow-xl border-4 border-urfa-light">
              <span className="text-3xl font-serif font-bold">20+</span>
              <span className="text-xs uppercase tracking-wider text-center">Yıllık<br/>Tecrübe</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-urfa-red"></div>
              <span className="text-urfa-red font-serif italic tracking-widest uppercase text-sm">Kültürel Miras</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-urfa-dark mb-6 leading-tight">
              Yüzyıllık Gelenek, <br/><span className="text-urfa-red">Eşsiz Bir Atmosfer</span>
            </h2>
            <p className="text-lg text-urfa-dark/70 mb-6 font-light leading-relaxed">
              Sıra gecesi, Şanlıurfa'nın sadece bir eğlence kültürü değil, aynı zamanda bir mektebidir. Dostluğun, muhabbetin ve müziğin harmanlandığı bu özel gecelerde, sizleri adeta zamanda bir yolculuğa çıkarıyoruz.
            </p>
            <p className="text-lg text-urfa-dark/70 mb-10 font-light leading-relaxed">
              Tarihi taş konaklarımızın avlusunda, usta ellerden çıkan çiğ köftemizin tadına bakarken, yöresel sanatçılarımızın seslendirdiği yanık türkülere eşlik edeceksiniz.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-urfa-red/10 flex items-center justify-center text-urfa-red shrink-0">
                  <Music size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl mb-2">Canlı Müzik</h4>
                  <p className="text-sm text-urfa-dark/60">Yöresel enstrümanlar ve usta seslerden Urfa türküleri.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-urfa-red/10 flex items-center justify-center text-urfa-red shrink-0">
                  <Utensils size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl mb-2">Yöresel Lezzetler</h4>
                  <p className="text-sm text-urfa-dark/60">Yoğrulan çiğ köfte, kebap çeşitleri ve şıllık tatlısı.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Menu = () => {
  return (
    <section id="menu" className="py-24 kilim-pattern text-urfa-light relative">
      <div className="absolute inset-0 bg-urfa-dark/90"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-urfa-gold"></div>
            <span className="text-urfa-gold font-serif italic tracking-widest uppercase text-sm">Lezzet Şöleni</span>
            <div className="h-[1px] w-12 bg-urfa-gold"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Geleneksel Fix Menü</h2>
          <p className="text-lg text-urfa-light/70 max-w-2xl mx-auto font-light">
            Sıra gecesi kültürünün ayrılmaz bir parçası olan yöresel lezzetlerimiz, usta aşçılarımız tarafından özenle hazırlanmaktadır.
          </p>
        </div>

        <div className="bg-urfa-light text-urfa-dark rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-urfa-red rounded-tl-xl m-4 opacity-20"></div>
          <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-urfa-red rounded-tr-xl m-4 opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-urfa-red rounded-bl-xl m-4 opacity-20"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-urfa-red rounded-br-xl m-4 opacity-20"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-serif text-2xl font-bold text-urfa-red mb-6 border-b border-urfa-border pb-4">Başlangıçlar & Ara Sıcaklar</h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-baseline">
                  <span className="font-medium">Geleneksel Urfa Çiğ Köftesi</span>
                  <span className="text-urfa-dark/40 text-sm border-b border-dotted flex-grow mx-4"></span>
                  <span className="text-urfa-gold"><Star size={16} fill="currentColor" /></span>
                </li>
                <li className="flex justify-between items-baseline">
                  <span className="font-medium">Fındık Lahmacun</span>
                  <span className="text-urfa-dark/40 text-sm border-b border-dotted flex-grow mx-4"></span>
                </li>
                <li className="flex justify-between items-baseline">
                  <span className="font-medium">Bostana Salatası</span>
                  <span className="text-urfa-dark/40 text-sm border-b border-dotted flex-grow mx-4"></span>
                </li>
                <li className="flex justify-between items-baseline">
                  <span className="font-medium">Mevsim Yeşillikleri tabağı</span>
                  <span className="text-urfa-dark/40 text-sm border-b border-dotted flex-grow mx-4"></span>
                </li>
                <li className="flex justify-between items-baseline">
                  <span className="font-medium">Lebeni Çorbası</span>
                  <span className="text-urfa-dark/40 text-sm border-b border-dotted flex-grow mx-4"></span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold text-urfa-red mb-6 border-b border-urfa-border pb-4">Ana Yemek & Tatlılar</h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-baseline">
                  <span className="font-medium">Karışık Urfa Kebap Tabağı</span>
                  <span className="text-urfa-dark/40 text-sm border-b border-dotted flex-grow mx-4"></span>
                  <span className="text-urfa-gold"><Star size={16} fill="currentColor" /></span>
                </li>
                <li className="flex justify-between items-baseline">
                  <span className="font-medium">Açık Ayran & Şalgam</span>
                  <span className="text-urfa-dark/40 text-sm border-b border-dotted flex-grow mx-4"></span>
                </li>
                <li className="flex justify-between items-baseline">
                  <span className="font-medium">Şıllık Tatlısı</span>
                  <span className="text-urfa-dark/40 text-sm border-b border-dotted flex-grow mx-4"></span>
                  <span className="text-urfa-gold"><Star size={16} fill="currentColor" /></span>
                </li>
                <li className="flex justify-between items-baseline">
                  <span className="font-medium">Meyve İkramı</span>
                  <span className="text-urfa-dark/40 text-sm border-b border-dotted flex-grow mx-4"></span>
                </li>
                <li className="flex justify-between items-baseline">
                  <span className="font-medium">Mırra (Acı Kahve)</span>
                  <span className="text-urfa-dark/40 text-sm border-b border-dotted flex-grow mx-4"></span>
                  <span className="text-urfa-gold"><Coffee size={16} /></span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-urfa-border text-center">
            <div className="inline-block bg-urfa-light/50 px-6 py-3 rounded-full border border-urfa-gold/30 mb-6">
              <p className="text-sm text-urfa-dark/60 uppercase tracking-widest font-semibold mb-1">Fiyat Aralığı</p>
              <p className="text-2xl font-serif font-bold text-urfa-dark">Kişi Başı 750 ₺ - 1200 ₺</p>
              <p className="text-xs text-urfa-dark/50 mt-1">* Fiyatlar seçilen güne ve grup sayısına göre değişiklik gösterebilir.</p>
            </div>
            
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition-all transform hover:scale-105 flex items-center gap-2 mx-auto w-fit shadow-lg shadow-green-500/30"
            >
              <MessageCircle size={24} />
              WhatsApp'tan Fiyat Al & Rezervasyon Yap
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "https://picsum.photos/seed/urfa-g1/600/400",
    "https://picsum.photos/seed/urfa-g2/400/600",
    "https://picsum.photos/seed/urfa-g3/600/600",
    "https://picsum.photos/seed/urfa-g4/800/600",
    "https://picsum.photos/seed/urfa-g5/400/400",
    "https://picsum.photos/seed/urfa-g6/600/800",
  ];

  return (
    <section id="galeri" className="py-24 bg-urfa-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-urfa-red"></div>
            <span className="text-urfa-red font-serif italic tracking-widest uppercase text-sm">Atmosfer</span>
            <div className="h-[1px] w-12 bg-urfa-red"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-urfa-dark mb-6">Mekandan Kareler</h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="break-inside-avoid rounded-xl overflow-hidden shadow-md group relative"
            >
              <img 
                src={src} 
                alt={`Urfa Sıra Gecesi Galeri ${index + 1}`} 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-urfa-dark/0 group-hover:bg-urfa-dark/40 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300" size={32} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    {
      name: "Ahmet Yılmaz",
      date: "2 hafta önce",
      text: "Hayatımda katıldığım en güzel sıra gecesiydi. Çiğ köfte efsane, müzikler harikaydı. Ailemle çok keyifli vakit geçirdik. Kesinlikle tavsiye ederim.",
      rating: 5
    },
    {
      name: "Ayşe Kaya",
      date: "1 ay önce",
      text: "Urfa'ya gelip de buraya uğramadan dönmeyin. Tarihi konak atmosferi sizi büyülüyor. Çalışanlar çok ilgili ve güler yüzlü. Yemekler çok lezzetli.",
      rating: 5
    },
    {
      name: "Mehmet Demir",
      date: "3 ay önce",
      text: "Fiyat performans olarak çok başarılı. Menü çok doyurucu, müzisyenler işinin ehli. Mırra ikramı ile geceyi sonlandırmak çok güzeldi.",
      rating: 5
    }
  ];

  return (
    <section id="yorumlar" className="py-24 bg-[#F5EFE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-urfa-gold"></div>
            <span className="text-urfa-gold font-serif italic tracking-widest uppercase text-sm">Misafirlerimiz</span>
            <div className="h-[1px] w-12 bg-urfa-gold"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-urfa-dark mb-6">Google Yorumları</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-urfa-border relative"
            >
              <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-white px-2">
                <div className="flex text-urfa-gold">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
              </div>
              <p className="text-urfa-dark/80 italic mb-6 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-urfa-red/10 flex items-center justify-center text-urfa-red font-serif font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-urfa-dark">{review.name}</h4>
                  <p className="text-xs text-urfa-dark/50">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SeoText = () => {
  return (
    <section className="py-24 bg-urfa-light border-t border-urfa-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-headings:font-serif prose-headings:text-urfa-dark prose-p:text-urfa-dark/70 prose-a:text-urfa-red">
        <h2 className="text-3xl font-bold mb-6 text-center font-serif">Şanlıurfa Sıra Gecesi Nedir?</h2>
        <p className="mb-6">
          <strong>Urfa sıra gecesi</strong>, Şanlıurfa'nın yüzyıllara dayanan, köklü bir kültürel mirasıdır. Sadece bir müzik ve eğlence meclisi değil, aynı zamanda dostluğun, kardeşliğin pekiştiği, gençlerin büyüklerinden edep ve erkan öğrendiği bir "halk mektebi"dir. Geleneksel olarak haftanın belirli günlerinde, sırasıyla farklı kişilerin ev sahipliğinde yapıldığı için "sıra gecesi" adını almıştır.
        </p>
        <h3 className="text-2xl font-bold mb-4 mt-10 font-serif">Sıra Gecesinde Neler Yapılır?</h3>
        <p className="mb-6">
          Gerçek bir <em>Urfa sıra gecesi</em> deneyiminde müzik ve yemek iç içedir. Gece, yöresel sanatçıların bağlama, ud, cümbüş, kanun ve darbuka eşliğinde seslendirdiği Urfa türküleri, gazeller ve hoyratlarla başlar. Müziğin ritmine kapılırken, bir yandan da usta eller tarafından yoğrulan meşhur <strong>Urfa çiğ köftesi</strong> ikram edilir. Çiğ köfte yoğrulması, sıra gecesinin en önemli ritüellerinden biridir.
        </p>
        <p className="mb-6">
          Gecenin ilerleyen saatlerinde yöresel yemekler (kebap çeşitleri, lahmacun vb.) servis edilir. Yemek sonrası ise Şanlıurfa'ya özgü <strong>şıllık tatlısı</strong> ve hazmı kolaylaştıran geleneksel acı kahve <strong>mırra</strong> ikramıyla gece son bulur.
        </p>
        <h3 className="text-2xl font-bold mb-4 mt-10 font-serif">Şanlıurfa'da Sıra Gecesi Nerede Yapılır?</h3>
        <p>
          Şanlıurfa'yı ziyaret eden yerli ve yabancı turistler için bu eşsiz deneyimi yaşamak artık çok daha kolay. Tarihi Urfa konaklarında, aslına uygun olarak düzenlenen sıra gecesi etkinliklerimizle sizlere unutulmaz bir akşam vaat ediyoruz. Profesyonel ekibimiz, otantik atmosferimiz ve zengin menümüzle <strong>Şanlıurfa'nın en iyi sıra gecesi</strong> deneyimini sunmaktan gurur duyuyoruz. Rezervasyon ve fiyat bilgisi için bizimle iletişime geçebilirsiniz.
        </p>
      </div>
    </section>
  );
};

const Faq = () => {
  const faqs = [
    {
      question: "Sıra gecesi programı saat kaçta başlıyor ve ne kadar sürüyor?",
      answer: "Programlarımız genellikle akşam 19:30 - 20:00 sularında başlamakta ve yaklaşık 3-4 saat sürmektedir. Detaylı saat bilgisi rezervasyon gününe göre değişiklik gösterebilir."
    },
    {
      question: "Menüde vejetaryen veya vegan seçenekleriniz var mı?",
      answer: "Evet, önceden belirtmeniz durumunda etsiz çiğ köfte ve çeşitli zeytinyağlı/sebze ağırlıklı alternatifler sunabilmekteyiz."
    },
    {
      question: "Çocuklar için katılım uygun mu? İndirim var mı?",
      answer: "Sıra gecelerimiz aile ortamında gerçekleştiği için çocuklar için son derece uygundur. 0-6 yaş arası çocuklarımız ücretsiz, 7-12 yaş arası çocuklarımız için %50 indirim uygulanmaktadır."
    },
    {
      question: "Rezervasyonu ne kadar önceden yapmalıyım?",
      answer: "Özellikle hafta sonları ve resmi tatillerde yoğunluk yaşandığı için en az 1-2 hafta önceden rezervasyon yaptırmanızı tavsiye ederiz."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="sss" className="py-24 bg-[#F5EFE6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-urfa-red"></div>
            <span className="text-urfa-red font-serif italic tracking-widest uppercase text-sm">Bilgi</span>
            <div className="h-[1px] w-12 bg-urfa-red"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-urfa-dark mb-6">Sıkça Sorulan Sorular</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-sm border border-urfa-border overflow-hidden"
            >
              <button 
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-serif font-bold text-lg text-urfa-dark">{faq.question}</span>
                <ChevronDown 
                  className={`text-urfa-red transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                  size={24} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-urfa-dark/70 font-light leading-relaxed border-t border-urfa-border/50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-urfa-dark text-urfa-light pt-20 pb-10 kilim-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-urfa-gold flex items-center justify-center text-urfa-dark font-serif font-bold text-xl">
                U
              </div>
              <span className="font-serif font-bold text-2xl tracking-wide">Urfa Sıra Gecesi</span>
            </div>
            <p className="text-urfa-light/60 font-light mb-6 leading-relaxed">
              Şanlıurfa'nın tarihi dokusunda, unutulmaz lezzetler ve eşsiz melodilerle dolu otantik bir sıra gecesi deneyimi için sizleri bekliyoruz.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-urfa-light/10 flex items-center justify-center hover:bg-urfa-gold hover:text-urfa-dark transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-urfa-light/10 flex items-center justify-center hover:bg-urfa-gold hover:text-urfa-dark transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-xl mb-6 text-urfa-gold">Hızlı Bağlantılar</h4>
            <ul className="space-y-3 font-light text-urfa-light/70">
              <li><a href="/#deneyim" className="hover:text-urfa-gold transition-colors">Deneyim</a></li>
              <li><a href="/#menu" className="hover:text-urfa-gold transition-colors">Menü & Fiyatlar</a></li>
              <li><a href="/#galeri" className="hover:text-urfa-gold transition-colors">Fotoğraf Galerisi</a></li>
              <li><a href="/#yorumlar" className="hover:text-urfa-gold transition-colors">Misafir Yorumları</a></li>
              <li><a href="/#sss" className="hover:text-urfa-gold transition-colors">Sıkça Sorulan Sorular</a></li>
              <li><Link to="/blog" className="hover:text-urfa-gold transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-xl mb-6 text-urfa-gold">İletişim</h4>
            <ul className="space-y-4 font-light text-urfa-light/70">
              <li className="flex items-start gap-3">
                <MapPin className="text-urfa-gold shrink-0 mt-1" size={20} />
                <span>Balıklıgöl Mah. Tarihi Konaklar Sok. No:12 Eyyübiye / Şanlıurfa</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-urfa-gold shrink-0" size={20} />
                <a href="tel:+905555555555" className="hover:text-urfa-gold transition-colors">0555 555 55 55</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="text-urfa-gold shrink-0" size={20} />
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-urfa-gold transition-colors">WhatsApp'tan Ulaşın</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-urfa-light/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-urfa-light/50 font-light">
          <p>&copy; {new Date().getFullYear()} Urfa Sıra Gecesi. Tüm hakları saklıdır.</p>
          <p>Tasarım & Geliştirme</p>
        </div>
      </div>
    </footer>
  );
};

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <main>
      <Hero />
      <Experience />
      <Menu />
      <Gallery />
      <Reviews />
      <SeoText />
      <Faq />
    </main>
  );
};

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="min-h-screen font-sans text-urfa-dark bg-urfa-light">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
          </Routes>
          <Footer />
          
          <a 
            href={WHATSAPP_LINK} 
            target="_blank" 
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-50 flex items-center justify-center"
          >
            <MessageCircle size={28} />
          </a>
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}
