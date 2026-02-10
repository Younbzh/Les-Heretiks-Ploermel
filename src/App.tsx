import React, { useState, useEffect } from 'react';
import { Beer, Flame, Sparkles, Crown, Moon, Package, Wine, ShoppingBag, MapPin, Mail, Instagram, Facebook, Menu, X, ExternalLink } from 'lucide-react';
import { siteConfig } from './config/siteConfig';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const iconMap: any = {
    flame: Flame,
    beer: Beer,
    sparkles: Sparkles,
    crown: Crown,
    moon: Moon,
    package: Package,
    wine: Wine,
    'shopping-bag': ShoppingBag
  };

  return (
    <div className="min-h-screen bg-black text-cream font-sans antialiased overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md border-b border-primary/30' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-primary blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <Beer className="h-10 w-10 text-primary relative animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-cream uppercase" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  {siteConfig.name}
                </h1>
                <p className="text-xs text-accent uppercase tracking-widest" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                  {siteConfig.tagline}
                </p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Bières', 'Histoire', 'Équipe', 'Services', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-cream/80 hover:text-primary transition-colors uppercase tracking-wider text-sm font-bold relative group"
                  style={{ fontFamily: "'Work Sans', sans-serif" }}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-cream hover:text-primary transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-secondary border-t border-primary/30">
            <div className="px-4 py-6 space-y-4">
              {['Bières', 'Histoire', 'Équipe', 'Services', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-cream/80 hover:text-primary transition-colors uppercase tracking-wider text-sm font-bold"
                  style={{ fontFamily: "'Work Sans', sans-serif" }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background avec texture grunge */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black"></div>
          {/* Pattern diagonal metal */}
          <div className="absolute inset-0 opacity-5" style={{ 
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, #d72638 35px, #d72638 70px)` 
          }}></div>
          {/* Vignette effect */}
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.6) 100%)'
          }}></div>
          {/* Red glow spots */}
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary rounded-full blur-[120px] opacity-30 animate-pulse"></div>
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary rounded-full blur-[120px] opacity-30 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pt-20">
          {/* Layout asymétrique rock */}
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[80vh]">
              
              {/* Colonne gauche - Logo & Identity */}
              <div className="flex flex-col items-center lg:items-start space-y-8 order-2 lg:order-1">
                {/* Logo avec effet stamp/badge metal */}
                <div className="relative group">
                  <div className="absolute -inset-4 bg-primary opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500"></div>
                  <div className="relative border-4 border-primary p-2 bg-black transform rotate-0 hover:rotate-2 transition-transform duration-300">
                    <img 
                      src="/548134893_4296866737263070_339743303059331158_n.jpg" 
                      alt="Les Heretiks Logo" 
                      className="w-72 h-72 object-contain filter brightness-110 contrast-125"
                    />
                  </div>
                  {/* Corner accents */}
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-t-4 border-l-4 border-accent"></div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 border-t-4 border-r-4 border-accent"></div>
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-4 border-l-4 border-accent"></div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-4 border-r-4 border-accent"></div>
                </div>

                {/* Manifesto court */}
                <div className="space-y-4 text-center lg:text-left">
                  <div className="flex items-center space-x-3 justify-center lg:justify-start">
                    <div className="h-px w-8 bg-primary"></div>
                    <p className="text-xs uppercase tracking-[0.3em] text-accent font-black" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                      Ploërmel • Bretagne
                    </p>
                    <div className="h-px w-8 bg-primary"></div>
                  </div>
                  
                  <p className="text-cream/80 text-lg leading-relaxed max-w-md" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                    Trois barbus, une station de brassage DIY, des recettes qui déchirent. Du houblon, du malt, et zéro compromis.
                  </p>

                  {/* Tags style setlist */}
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    <span className="px-3 py-1 border border-primary/50 text-primary text-xs uppercase font-bold">IPA</span>
                    <span className="px-3 py-1 border border-primary/50 text-primary text-xs uppercase font-bold">Stout</span>
                    <span className="px-3 py-1 border border-primary/50 text-primary text-xs uppercase font-bold">Pale Ale</span>
                    <span className="px-3 py-1 border border-accent/50 text-accent text-xs uppercase font-bold">Craft</span>
                  </div>
                </div>
              </div>

              {/* Colonne droite - Titre massif & CTAs */}
              <div className="flex flex-col justify-center space-y-10 order-1 lg:order-2">
                {/* Titre avec effet stencil/pochoir */}
                <div className="space-y-6">
                  <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase leading-[0.85] text-cream" 
                      style={{ 
                        fontFamily: "'Bebas Neue', sans-serif",
                        textShadow: '4px 4px 0px #d72638, 8px 8px 0px rgba(0,0,0,0.5)'
                      }}>
                    Les<br/>Heretiks
                  </h1>

                  {/* Sous-titre avec slash */}
                  <div className="flex items-center space-x-3">
                    <div className="h-1 w-12 bg-primary transform -skew-x-12"></div>
                    <p className="text-xl md:text-2xl uppercase tracking-wider text-accent font-black" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                      Bières Rebelles
                    </p>
                  </div>

                  {/* Status badge brutal */}
                  <div className="inline-block">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary blur-sm"></div>
                      <div className="relative px-6 py-3 bg-black border-2 border-primary transform -skew-x-6">
                        <p className="text-primary font-black uppercase text-sm tracking-widest transform skew-x-6" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                          ⚠ En Construction ⚠
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTAs agressifs */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#bières"
                    className="group relative px-8 py-5 bg-primary border-2 border-primary text-white font-black uppercase tracking-wider transition-all duration-200 hover:bg-transparent hover:text-primary active:translate-y-1 text-center overflow-hidden"
                    style={{ fontFamily: "'Work Sans', sans-serif" }}
                  >
                    <span className="relative z-10 flex items-center justify-center space-x-2">
                      <Beer className="h-5 w-5" />
                      <span>Nos Bières</span>
                    </span>
                    {/* Grain texture overlay */}
                    <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ 
                      backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")'
                    }}></div>
                  </a>
                  
                  <a
                    href="#contact"
                    className="group px-8 py-5 border-2 border-cream bg-transparent text-cream font-black uppercase tracking-wider transition-all duration-200 hover:bg-cream hover:text-black active:translate-y-1 text-center"
                    style={{ fontFamily: "'Work Sans', sans-serif" }}
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <Mail className="h-5 w-5" />
                      <span>Contact</span>
                    </span>
                  </a>
                </div>

                {/* Social links style underground */}
                <div className="flex items-center space-x-4">
                  <span className="text-cream/50 text-xs uppercase tracking-wider font-bold">Suivez-nous</span>
                  <div className="h-px flex-1 bg-cream/20"></div>
                  <a href="https://www.instagram.com/brasserie_heretiks/" target="_blank" rel="noopener noreferrer" 
                     className="p-2 border border-cream/30 hover:border-primary hover:bg-primary/10 transition-colors">
                    <Instagram className="h-4 w-4 text-cream" />
                  </a>
                  <a href="https://www.facebook.com/brasserielesheretiks" target="_blank" rel="noopener noreferrer"
                     className="p-2 border border-cream/30 hover:border-primary hover:bg-primary/10 transition-colors">
                    <Facebook className="h-4 w-4 text-cream" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator minimaliste */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2 animate-bounce">
            <span className="text-cream/40 text-xs uppercase tracking-wider">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-cream/40 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Bannière Travaux en Cours */}
      <section className="py-16 bg-gradient-to-r from-secondary via-black to-secondary relative overflow-hidden border-t-4 border-b-4 border-primary">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 20px, ${siteConfig.colors.primary} 20px, ${siteConfig.colors.primary} 22px)` }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center space-x-3 bg-primary/20 backdrop-blur-sm px-8 py-4 mb-6 border-2 border-primary">
              <Sparkles className="h-8 w-8 text-primary animate-pulse" />
              <span className="text-2xl md:text-4xl font-black uppercase text-cream tracking-wider" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                🚧 Brasserie en Construction 🚧
              </span>
              <Sparkles className="h-8 w-8 text-primary animate-pulse" />
            </div>
            
            <p className="text-lg md:text-xl text-cream/90 font-bold max-w-3xl mx-auto mb-8" style={{ fontFamily: "'Work Sans', sans-serif" }}>
              Notre brasserie est actuellement en travaux ! Suivez l'avancée du projet et nos brassins test sur nos réseaux sociaux.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://www.instagram.com/brasserie_heretiks/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center space-x-3 px-8 py-4 bg-primary hover:bg-accent text-black font-bold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-primary/50 hover:shadow-accent/50 hover:scale-105"
                style={{ fontFamily: "'Work Sans', sans-serif" }}
              >
                <Instagram className="h-6 w-6 group-hover:scale-110 transition-transform" />
                <span>Suivre sur Instagram</span>
              </a>
              
              <a
                href="https://www.facebook.com/brasserielesheretiks"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center space-x-3 px-8 py-4 bg-primary hover:bg-accent text-black font-bold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-primary/50 hover:shadow-accent/50 hover:scale-105"
                style={{ fontFamily: "'Work Sans', sans-serif" }}
              >
                <Facebook className="h-6 w-6 group-hover:scale-110 transition-transform" />
                <span>Suivre sur Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bières Section */}
      <section id="bières" className="py-24 bg-gradient-to-b from-black via-secondary to-black relative">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, ${siteConfig.colors.primary} 10px, ${siteConfig.colors.primary} 11px)` }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black uppercase mb-4 text-cream" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              Nos Bières
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
            <p className="mt-6 text-xl text-cream/70" style={{ fontFamily: "'Work Sans', sans-serif" }}>
              Des recettes audacieuses, des houblons généreux, du caractère à chaque gorgée
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteConfig.beers.map((beer, index) => {
              const IconComponent = iconMap[beer.icon];
              return (
                <div
                  key={beer.name}
                  className="group relative bg-gradient-to-br from-secondary to-black border-2 border-cream/10 hover:border-primary p-8 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-black uppercase text-cream mb-1" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                        {beer.name}
                      </h3>
                      <p className="text-sm uppercase tracking-wider text-accent font-bold" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                        {beer.style}
                      </p>
                    </div>
                    <IconComponent className="h-10 w-10 text-primary group-hover:text-accent transition-colors" />
                  </div>

                  <p className="text-cream/70 leading-relaxed" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                    {beer.description}
                  </p>

                  {beer.name === "Kampot Life" && (
                    <div className="mt-4 inline-block px-3 py-1 bg-primary/20 border border-primary text-primary text-xs uppercase tracking-wider font-bold">
                      Best-Seller
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Histoire Section */}
      <section id="histoire" className="py-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-black uppercase mb-8 text-cream" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                Notre Histoire
              </h2>
              <div className="space-y-6 text-lg text-cream/80" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                <p className="leading-relaxed">
                  {siteConfig.about.story}
                </p>
                <p className="leading-relaxed">
                  {siteConfig.about.philosophy}
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {siteConfig.about.values.map((value, index) => (
                  <div key={index} className="flex items-center space-x-3 group">
                    <div className="h-2 w-2 bg-primary group-hover:bg-accent transition-colors"></div>
                    <span className="text-cream/90 font-medium" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="/94e15b9d6089698e15b9d60896ce15v-960x640.jpg"
                  alt="L'équipe des Heretiks"
                  className="w-full h-auto shadow-2xl border-4 border-cream/10 hover:border-primary transition-colors duration-500"
                />
                <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-primary/20 blur-3xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Équipe Section */}
      <section id="équipe" className="py-24 bg-gradient-to-b from-black via-secondary to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black uppercase mb-4 text-cream" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              L'Équipe
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
            <p className="mt-6 text-xl text-cream/70" style={{ fontFamily: "'Work Sans', sans-serif" }}>
              Trois copains, une passion, des bières qui déchirent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteConfig.founders.map((founder, index) => (
              <div
                key={founder.name}
                className="group relative bg-gradient-to-b from-secondary to-black border-2 border-cream/10 hover:border-accent p-8 transition-all duration-500 hover:-translate-y-2"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative z-10">
                  <div className="mb-6">
                    <h3 className="text-3xl font-black uppercase text-cream mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      {founder.name}
                    </h3>
                    <p className="text-sm uppercase tracking-wider text-accent font-bold mb-2" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                      {founder.role}
                    </p>
                    <p className="text-xs text-cream/50">{founder.age} ans • {founder.origin}</p>
                  </div>

                  <p className="text-cream/70 text-sm leading-relaxed mb-4" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                    {founder.bio}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-start space-x-2">
                      <Beer className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-cream/60">{founder.favoriteBeers}</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Sparkles className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-cream/60">{founder.music}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black uppercase mb-4 text-cream" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              Nos Services
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {siteConfig.services.map((service, index) => {
              const IconComponent = iconMap[service.icon];
              return (
                <div
                  key={service.title}
                  className="bg-gradient-to-br from-secondary to-black border-2 border-cream/10 hover:border-primary p-8 transition-all duration-500 group hover:scale-105"
                >
                  <IconComponent className="h-12 w-12 text-primary group-hover:text-accent transition-colors mb-4" />
                  <h3 className="text-2xl font-black uppercase text-cream mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                    {service.title}
                  </h3>
                  <p className="text-cream/70" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.features.map((feature, index) => (
              <div
                key={feature.title}
                className={`p-6 border-2 ${feature.highlight ? 'border-primary bg-primary/5' : 'border-cream/10 bg-secondary'} transition-all duration-300 hover:border-accent`}
              >
                <h4 className="text-lg font-bold uppercase text-cream mb-2" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                  {feature.title}
                </h4>
                <p className="text-sm text-cream/70" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-t from-black via-secondary to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black uppercase mb-4 text-cream" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              Contact
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Info Contact */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4 group">
                <MapPin className="h-6 w-6 text-primary flex-shrink-0 group-hover:text-accent transition-colors" />
                <div>
                  <h3 className="text-xl font-bold text-cream mb-1" style={{ fontFamily: "'Work Sans', sans-serif" }}>Adresse</h3>
                  <p className="text-cream/70">{siteConfig.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <Mail className="h-6 w-6 text-primary flex-shrink-0 group-hover:text-accent transition-colors" />
                <div>
                  <h3 className="text-xl font-bold text-cream mb-1" style={{ fontFamily: "'Work Sans', sans-serif" }}>Email</h3>
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-cream/70 hover:text-primary transition-colors">
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              {siteConfig.contact.phone && (
                <div className="flex items-start space-x-4 group">
                  <Beer className="h-6 w-6 text-primary flex-shrink-0 group-hover:text-accent transition-colors" />
                  <div>
                    <h3 className="text-xl font-bold text-cream mb-1" style={{ fontFamily: "'Work Sans', sans-serif" }}>Téléphone</h3>
                    <a href={`tel:${siteConfig.contact.phone}`} className="text-cream/70 hover:text-primary transition-colors">
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-8 border-t border-cream/10">
                <h3 className="text-xl font-bold text-cream mb-4" style={{ fontFamily: "'Work Sans', sans-serif" }}>Horaires</h3>
                <p className="text-cream/70 mb-2">{siteConfig.hours.type}</p>
                <p className="text-sm text-cream/50">{siteConfig.hours.note}</p>
              </div>

              {(siteConfig.social.instagram || siteConfig.social.facebook) && (
                <div className="flex space-x-4 pt-4">
                  {siteConfig.social.instagram && (
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-primary hover:bg-accent transition-colors text-white"
                    >
                      <Instagram className="h-6 w-6" />
                    </a>
                  )}
                  {siteConfig.social.facebook && (
                    <a
                      href={siteConfig.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-primary hover:bg-accent transition-colors text-white"
                    >
                      <Facebook className="h-6 w-6" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Google Maps */}
            <div className="h-[400px] lg:h-full min-h-[400px] border-4 border-cream/10 hover:border-primary transition-colors">
              <iframe
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${siteConfig.contact.location.lat},${siteConfig.contact.location.lng}&zoom=15`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation Les Heretiks"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary border-t border-primary/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <Beer className="h-8 w-8 text-primary" />
              <div>
                <p className="text-xl font-black uppercase text-cream" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  {siteConfig.name}
                </p>
                <p className="text-xs text-cream/50">Brasserie Artisanale • Ploërmel</p>
              </div>
            </div>

            <div className="text-center text-sm text-cream/50" style={{ fontFamily: "'Work Sans', sans-serif" }}>
              <p>© {new Date().getFullYear()} Les Heretiks • Tous droits réservés</p>
              <p className="mt-1 text-xs">L'abus d'alcool est dangereux pour la santé. À consommer avec modération.</p>
            </div>

            <div className="text-sm text-cream/50" style={{ fontFamily: "'Work Sans', sans-serif" }}>
              <a href="https://www.avalonstratege.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center space-x-1">
                <span>Site par Avalon Stratège</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Work+Sans:wght@400;500;700;900&display=swap');
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }

        html {
          scroll-behavior: smooth;
        }

        :root {
          --primary: ${siteConfig.colors.primary};
          --secondary: ${siteConfig.colors.secondary};
          --accent: ${siteConfig.colors.accent};
          --hops: ${siteConfig.colors.hops};
          --cream: ${siteConfig.colors.cream};
          --dark: ${siteConfig.colors.dark};
          --light: ${siteConfig.colors.light};
        }
      `}</style>
    </div>
  );
}

export default App;