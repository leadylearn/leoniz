import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../css/main.css'

const LeonizAbout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const timelineItemsRef = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    timelineItemsRef.current.forEach(item => {
      if (item) {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(item);
      }
    });

    return () => observer.disconnect();
  }, []);

  const teamMembers = [
    {
      name: 'Sophie Moreau',
      role: 'CEO & Fondatrice',
      description: '15 ans d\'expérience en transformation digitale et stratégie d\'entreprise. Diplômée HEC Paris, ancienne consultante McKinsey.',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      tags: ['Stratégie', 'Leadership']
    },
    {
      name: 'Marc Dubois',
      role: 'CTO & Directeur Solutions IT',
      description: 'Expert en architecture cloud et cybersécurité. 12 ans chez Microsoft Azure, certifié AWS Solutions Architect.',
      avatar: 'https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg',
      tags: ['Cloud', 'Sécurité']
    },
    {
      name: 'Claire Martin',
      role: 'Directrice RSE & Durabilité',
      description: 'Spécialiste en développement durable et compliance. MBA INSEAD, 10 ans d\'expérience en conseil environnemental.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=400&h=400&auto=format&fit=crop&ixlib=rb-4.0.3',
      tags: ['RSE', 'Compliance']
    }
  ];

  const values = [
    {
      title: 'Adaptabilité',
      description: 'Nous évoluons avec vos besoins, ajustant nos approches et solutions pour répondre aux défis changeants de votre entreprise.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
        </svg>
      ),
      color: 'bg-secondary-500 group-hover:bg-secondary-400'
    },
    {
      title: 'Excellence',
      description: 'Nous visons l\'excellence dans chaque projet, combinant expertise technique approfondie et vision stratégique pour des résultats exceptionnels.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
        </svg>
      ),
      color: 'bg-accent-500 group-hover:bg-accent-400'
    },
    {
      title: 'Responsabilité',
      description: 'Nous intégrons la responsabilité sociale et environnementale dans toutes nos recommandations pour un impact positif durable.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"/>
        </svg>
      ),
      color: 'bg-success-500 group-hover:bg-success-400'
    }
  ];

  const timeline = [
    {
      year: '2018 - Fondation',
      description: 'Création de Leoniz avec une vision claire : offrir une expertise consultative qui s\'adapte aux besoins évolutifs des entreprises modernes.',
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
        </svg>
      ),
      color: 'bg-secondary-500',
      side: 'left'
    },
    {
      year: '2020 - Expansion Management',
      description: 'Intégration des solutions de management et d\'optimisation des processus, répondant aux nouveaux défis organisationnels post-pandémie.',
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
        </svg>
      ),
      color: 'bg-accent-500',
      side: 'right'
    },
    {
      year: '2022 - Pilier RSE',
      description: 'Lancement de notre division Conseil RSE, complétant notre offre avec l\'expertise en responsabilité sociale et durabilité.',
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"/>
        </svg>
      ),
      color: 'bg-success-500',
      side: 'left'
    },
    {
      year: '2025 - Excellence Intégrée',
      description: 'Aujourd\'hui, Leoniz Corporate Hub représente l\'excellence en expertise adaptative, offrant des solutions intégrées qui évoluent avec nos clients.',
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
        </svg>
      ),
      color: 'bg-primary-500',
      side: 'right'
    }
  ];

  return (
    <div className="bg-background font-source-sans">
      {/* Navigation Header */}
      <header className="bg-white shadow-soft sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="homepage.html" className="flex items-center">
                <svg className="h-10 w-10 text-primary" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="8" fill="currentColor"/>
                  <path d="M12 28V12h3v13h8v3H12z" fill="white"/>
                  <circle cx="28" cy="16" r="4" fill="white"/>
                </svg>
                <span className="ml-2 text-xl font-inter font-bold text-primary">Leoniz</span>
              </a>
            </div>

            {/* Desktop Navigation */}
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
                <a href="/contact" className="btn-primary">Contact</a>
              </div>
            </div>

            {/* Mobile menu button */}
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

          {/* Mobile Navigation Menu */}
          <div id="mobile-menu" className={`md:hidden ${mobileMenuOpen ? '' : 'hidden'}`}>
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-primary-200">
              <a href="homepage.html" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Accueil</a>
              <a href="about.html" className="text-primary font-semibold block px-3 py-2 rounded-md text-base">À Propos</a>
              <a href="it_solutions.html" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Solutions IT</a>
              <a href="management_solutions.html" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Solutions Management</a>
              <a href="csr_consulting.html" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Conseil RSE</a>
              <a href="contact.html" className="btn-primary mt-2 inline-block">Contact</a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 overflow-hidden py-20">
        {/* Background Pattern */}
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-inter font-bold text-white mb-6">
              Notre <span className="text-secondary-300">Histoire</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-200 max-w-3xl mx-auto">
              Expertise adaptative qui évolue avec vos besoins depuis 2018
            </p>
          </div>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-6">
                L'Expertise qui S'Adapte
              </h2>
              <div className="space-y-6 text-lg text-text-secondary">
                <p>
                  Leoniz Corporate Hub incarne l'<strong className="text-primary">expertise adaptative</strong> - une approche consultative avant-gardiste qui ne se contente pas de livrer des services, mais évolue avec les besoins de nos clients et les dynamiques du marché.
                </p>
                <p>
                  Notre marque représente la <strong className="text-primary">flexibilité intelligente</strong>, où les connaissances techniques approfondies rencontrent l'insight stratégique et la responsabilité sociale. Nous sommes le partenaire de confiance qui grandit avec les entreprises.
                </p>
                <p>
                  Nous offrons des solutions complètes tout en maintenant l'agilité nécessaire pour s'adapter aux conditions changeantes du marché. Notre expertise couvre trois domaines essentiels : <span className="text-secondary-600 font-semibold">Solutions IT</span>, <span className="text-accent-600 font-semibold">Management</span> et <span className="text-success-600 font-semibold">Conseil RSE</span>.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="video-frame bg-gradient-to-r from-secondary-600 to-accent-600 p-1 rounded-xl">
                <div className="bg-black rounded-lg overflow-hidden aspect-video">
                  <img 
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3" 
                    alt="Équipe Leoniz en réunion stratégique" 
                    className="w-full h-full object-cover" 
                    loading="lazy" 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Nos Valeurs Fondamentales
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Les principes qui guident notre expertise adaptative
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card group hover:shadow-xl transition-all duration-300 text-center">
                <div className={`w-16 h-16 ${value.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-inter font-bold text-primary mb-4">{value.title}</h3>
                <p className="text-text-secondary">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Notre Équipe de Direction
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Des experts reconnus qui allient vision stratégique et expertise technique
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card group hover:shadow-xl transition-all duration-300 text-center">
                <div className="relative mb-6">
                  <img 
                    src={member.avatar} 
                    alt={`${member.name} - ${member.role}`} 
                    className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-primary-200 group-hover:border-secondary-400 transition-colors duration-300" 
                    loading="lazy" 
                  />
                </div>
                <h3 className="text-xl font-inter font-bold text-primary mb-2">{member.name}</h3>
                <p className="text-secondary-600 font-semibold mb-4">{member.role}</p>
                <p className="text-text-secondary text-sm mb-4">{member.description}</p>
                <div className="flex justify-center space-x-3">
                  {member.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evolution Timeline Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Notre Évolution
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Un parcours d'adaptation continue et de croissance stratégique
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-300 hidden md:block"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className="relative flex items-center md:justify-between">
                  {item.side === 'left' ? (
                    <>
                      <div className="md:w-5/12 md:text-right">
                        <div className="card" ref={el => timelineItemsRef.current[index] = el}>
                          <div className="flex items-center md:justify-end mb-4">
                            <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center mr-4 md:mr-0 md:ml-4 md:order-2`}>
                              {item.icon}
                            </div>
                            <h3 className="text-xl font-inter font-bold text-primary md:order-1">{item.year}</h3>
                          </div>
                          <p className="text-text-secondary">{item.description}</p>
                        </div>
                      </div>
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white hidden md:block"></div>
                      <div className="md:w-5/12"></div>
                    </>
                  ) : (
                    <>
                      <div className="md:w-5/12"></div>
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white hidden md:block"></div>
                      <div className="md:w-5/12">
                        <div className="card" ref={el => timelineItemsRef.current[index] = el}>
                          <div className="flex items-center mb-4">
                            <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center mr-4`}>
                              {item.icon}
                            </div>
                            <h3 className="text-xl font-inter font-bold text-primary">{item.year}</h3>
                          </div>
                          <p className="text-text-secondary">{item.description}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-inter font-bold text-white mb-6">
            Prêt à Découvrir Notre Expertise ?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Rencontrez notre équipe et découvrez comment notre approche adaptative peut transformer votre entreprise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="contact.html" className="bg-white text-primary px-8 py-4 rounded-lg font-inter font-semibold hover:bg-primary-50 transition-all duration-300 transform hover:scale-105">
              Planifier une Rencontre
            </a>
            <a href="homepage.html" className="border-2 border-white text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-white hover:text-primary transition-all duration-300">
              Voir Nos Services
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <svg className="h-8 w-8 text-secondary-400" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="40" height="40" rx="8" fill="currentColor"/>
                  <path d="M12 28V12h3v13h8v3H12z" fill="white"/>
                  <circle cx="28" cy="16" r="4" fill="white"/>
                </svg>
                <span className="ml-2 text-xl font-inter font-bold">Leoniz Corporate Hub</span>
              </div>
              <p className="text-primary-300 mb-6 max-w-md">
                Expertise adaptative en solutions IT, management et RSE. Nous évoluons avec vos besoins pour transformer votre entreprise durablement.
              </p>
              <div className="flex space-x-4">
                <a href="javascript:void(0)" className="text-primary-400 hover:text-secondary-400 transition-colors duration-300">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="javascript:void(0)" className="text-primary-400 hover:text-secondary-400 transition-colors duration-300">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="javascript:void(0)" className="text-primary-400 hover:text-secondary-400 transition-colors duration-300">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-inter font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                <li><a href="it_solutions.html" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Solutions IT</a></li>
                <li><a href="management_solutions.html" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Solutions Management</a></li>
                <li><a href="csr_consulting.html" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Conseil RSE</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-lg font-inter font-semibold mb-4">Entreprise</h3>
              <ul className="space-y-2">
                <li><a href="about.html" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">À Propos</a></li>
                <li><a href="contact.html" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Contact</a></li>
                <li><a href="javascript:void(0)" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Carrières</a></li>
                <li><a href="javascript:void(0)" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Actualités</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-primary-400 text-sm">
              © 2025 Leoniz Corporate Hub. Tous droits réservés.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="javascript:void(0)" className="text-primary-400 hover:text-secondary-400 text-sm transition-colors duration-300">Politique de Confidentialité</a>
              <a href="javascript:void(0)" className="text-primary-400 hover:text-secondary-400 text-sm transition-colors duration-300">Conditions d'Utilisation</a>
              <a href="javascript:void(0)" className="text-primary-400 hover:text-secondary-400 text-sm transition-colors duration-300">RGPD</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LeonizAbout;