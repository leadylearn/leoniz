import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "../css/main.css";

const LeonizHomepage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: 'Solutions IT Innovantes',
      description: 'Transformation digitale et infrastructure technologique',
      videoSrc: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      fallbackImg: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3'
    },
    {
      title: 'Optimisation Management',
      description: 'Processus efficaces et transformation organisationnelle',
      videoSrc: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
      fallbackImg: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      title: 'Conseil RSE Durable',
      description: 'Responsabilité sociale et impact environnemental',
      videoSrc: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4',
      fallbackImg: 'https://cdn.pixabay.com/photo/2020/04/06/13/37/coffee-5009730_1280.jpg'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    const videos = document.querySelectorAll('video');
    videos.forEach((video) => video.pause());
    if (videos[currentSlide]) {
      videos[currentSlide].play().catch((e) => console.log('Autoplay prevented:', e));
    }
  }, [currentSlide]);

  const testimonials = [
    {
      name: 'Jean Dupont',
      role: 'Directeur IT, TechCorp',
      quote: `"L'expertise de Leoniz en transformation digitale a révolutionné notre infrastructure. Leur approche adaptative nous a permis d'évoluer sans interruption."`,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop&ixlib=rb-4.0.3'
    },
    {
      name: 'Marie Laurent',
      role: 'CEO, InnovateGroup',
      quote: `"Leur approche intégrée management-IT-RSE a transformé notre organisation. Nous avons gagné 40% d'efficacité tout en améliorant notre impact environnemental."`,
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
    },
    {
      name: 'Pierre Martin',
      role: 'Directeur RSE, EcoSolutions',
      quote: `"Leoniz nous a accompagnés dans notre démarche RSE avec une expertise technique remarquable. Leur vision holistique fait la différence."`,
      avatar: 'https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg'
    }
  ];

  const showSlide = (index) => setCurrentSlide(index);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="bg-background font-source-sans">
      {/* Navigation Header - Inchangé, bien configuré */}
      <header className="bg-white shadow-soft sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center">
                <svg className="h-10 w-10 text-primary" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="8" fill="currentColor"/>
                  <path d="M12 28V12h3v13h8v3H12z" fill="white"/>
                  <circle cx="28" cy="16" r="4" fill="white"/>
                </svg>
                <span className="ml-2 text-xl font-inter font-bold text-primary">Leoniz</span>
              </Link>
            </div>

            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <Link to="/" className="text-primary font-semibold px-3 py-2 rounded-md text-sm transition-smooth hover:bg-primary-50">Accueil</Link>
                <Link to="/about" className="text-text-secondary hover:text-primary px-3 py-2 rounded-md text-sm transition-smooth hover:bg-primary-50">À Propos</Link>
                <div className="relative group">
                  <button className="text-text-secondary hover:text-primary px-3 py-2 rounded-md text-sm transition-smooth hover:bg-primary-50 flex items-center">
                    Services
                    <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>
                  <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    <div className="py-1">
                      <Link to="/it-solutions" className="block px-4 py-2 text-sm text-text-secondary hover:bg-primary-50 hover:text-primary">Solutions IT</Link>
                      <Link to="/management-solutions" className="block px-4 py-2 text-sm text-text-secondary hover:bg-primary-50 hover:text-primary">Solutions Management</Link>
                      <Link to="/csr-consulting" className="block px-4 py-2 text-sm text-primary font-semibold bg-primary-50">Conseil RSE</Link>
                    </div>
                  </div>
                </div>
                <Link to="/contact" className="btn-primary">Contact</Link>
              </div>
            </div>

            <div className="md:hidden">
              <button
                id="mobile-menu-button"
                className="text-text-secondary hover:text-primary p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
            </div>
          </div>

          <div id="mobile-menu" className={`md:hidden ${mobileMenuOpen ? '' : 'hidden'}`}>
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-primary-200">
              <Link to="/" className="text-primary font-semibold block px-3 py-2 rounded-md text-base">Accueil</Link>
              <Link to="/about" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">À Propos</Link>
              <Link to="/it-solutions" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Solutions IT</Link>
              <Link to="/management-solutions" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Solutions Management</Link>
              <Link to="/csr-consulting" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Conseil RSE</Link>
              <Link to="/contact" className="btn-primary mt-2 inline-block">Contact</Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section - Inchangé */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)"/>
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-inter font-bold text-white mb-6">
              Expertise <span className="text-secondary-300">Adaptative</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-200 max-w-3xl mx-auto mb-8">
              Solutions intégrées en IT, Management et RSE qui évoluent avec vos besoins
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="video-frame relative bg-gradient-to-r from-secondary-600 to-accent-600 p-1 rounded-xl shadow-2xl">
              <div className="bg-black rounded-lg overflow-hidden">
                <div id="video-carousel" className="relative aspect-video">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`video-slide absolute inset-0 transition-opacity duration-300 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                    >
                      <video className="w-full h-full object-cover" muted loop>
                        <source src={slide.videoSrc} type="video/mp4" />
                        <img
                          src={slide.fallbackImg}
                          alt={slide.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </video>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end">
                        <div className="p-8 text-white">
                          <h3 className="text-2xl font-inter font-bold mb-2">{slide.title}</h3>
                          <p className="text-lg opacity-90">{slide.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      className={`carousel-dot w-3 h-3 rounded-full bg-white transition-all duration-300 ${
                        index === currentSlide ? 'opacity-100' : 'opacity-50'
                      } hover:opacity-100`}
                      onClick={() => showSlide(index)}
                    />
                  ))}
                </div>

                <button
                  id="prev-slide"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
                  onClick={prevSlide}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                  </svg>
                </button>
                <button
                  id="next-slide"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300"
                  onClick={nextSlide}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
            <Link to="/it-solutions" className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary-400 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-white mb-2">Solutions IT</h3>
              <p className="text-primary-200">Infrastructure & Transformation Digitale</p>
            </Link>

            <Link to="/management-solutions" className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-400 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-white mb-2">Solutions Management</h3>
              <p className="text-primary-200">Optimisation & Transformation Organisationnelle</p>
            </Link>

            <Link to="/csr-consulting" className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-success-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-success-400 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-white mb-2">Conseil RSE</h3>
              <p className="text-primary-200">Responsabilité Sociale & Durabilité</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials - Inchangé */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">Témoignages Clients</h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">Découvrez comment nos solutions intégrées transforment les entreprises</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card group hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover mr-4" loading="lazy" />
                  <div>
                    <h4 className="font-inter font-semibold text-primary">{testimonial.name}</h4>
                    <p className="text-sm text-text-secondary">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-text-secondary italic mb-4">{testimonial.quote}</p>
                <div className="flex text-accent-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Inchangé */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-inter font-bold text-white mb-6">Prêt à Transformer Votre Entreprise ?</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">Découvrez comment notre expertise adaptative peut révolutionner votre organisation avec des solutions intégrées IT, Management et RSE.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-primary px-8 py-4 rounded-lg font-inter font-semibold hover:bg-primary-50 transition-all duration-300 transform hover:scale-105">
              Planifier une Consultation
            </Link>
            <Link to="/about" className="border-2 border-white text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-white hover:text-primary transition-all duration-300">
              En Savoir Plus
            </Link>
          </div>
        </div>
      </section>

      {/* Footer - Fixé pour ESLint (social icons en <button>, placeholders en <Link> ou <button>) */}
      <footer className="bg-primary-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <svg className="h-8 w-8 text-secondary-400" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="8" fill="currentColor"/>
                  <path d="M12 28V12h3v13h8v3H12z" fill="white"/>
                  <circle cx="28" cy="16" r="4" fill="white"/>
                </svg>
                <span className="ml-2 text-xl font-inter font-bold">Leoniz Corporate Hub</span>
              </div>
              <p className="text-primary-300 mb-6 max-w-md">Expertise adaptative en solutions IT, management et RSE. Nous évoluons avec vos besoins pour transformer votre entreprise durablement.</p>
              <div className="flex space-x-4">
                {/* Social icons fixés avec <button> pour accessibilité */}
                <button type="button" className="text-primary-400 hover:text-secondary-400 transition-colors duration-300" onClick={() => window.open('https://twitter.com/leoniz', '_blank')} aria-label="Twitter">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </button>
                <button type="button" className="text-primary-400 hover:text-secondary-400 transition-colors duration-300" onClick={() => window.open('https://linkedin.com/company/leoniz', '_blank')} aria-label="LinkedIn">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </button>
                <button type="button" className="text-primary-400 hover:text-secondary-400 transition-colors duration-300" onClick={() => window.open('https://github.com/leoniz', '_blank')} aria-label="GitHub">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
                  </svg>
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-inter font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                <li><Link to="/it-solutions" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Solutions IT</Link></li>
                <li><Link to="/management-solutions" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Solutions Management</Link></li>
                <li><Link to="/csr-consulting" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Conseil RSE</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-inter font-semibold mb-4">Entreprise</h3>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">À Propos</Link></li>
                <li><Link to="/contact" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Contact</Link></li>
                {/* Placeholders fixés en <button> – remplacez par <Link> si routes ajoutées */}
                <li><button type="button" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300" onClick={() => alert('Page Carrières en développement')}>Carrières</button></li>
                <li><button type="button" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300" onClick={() => alert('Page Actualités en développement')}>Actualités</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-primary-400 text-sm">© 2025 Leoniz Corporate Hub. Tous droits réservés.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {/* Liens légaux fixés en <button> – ajoutez routes ou URLs réelles */}
              <button type="button" className="text-primary-400 hover:text-secondary-400 text-sm transition-colors duration-300" onClick={() => alert('Politique de Confidentialité')}>Politique de Confidentialité</button>
              <button type="button" className="text-primary-400 hover:text-secondary-400 text-sm transition-colors duration-300" onClick={() => alert('Conditions d\'Utilisation')}>Conditions d'Utilisation</button>
              <button type="button" className="text-primary-400 hover:text-secondary-400 text-sm transition-colors duration-300" onClick={() => alert('RGPD')}>RGPD</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LeonizHomepage;