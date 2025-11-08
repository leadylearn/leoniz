import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "../css/main.css";

const LeonizITSolutions = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('infrastructure');
  const [activeFilter, setActiveFilter] = useState('all');
  const [headerScrolled, setHeaderScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      category: 'cloud',
      title: 'Migration AWS - TechCorp',
      description: 'Migration complète de l\'infrastructure on-premise vers AWS avec architecture microservices et conteneurisation.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&h=600&auto=format&fit=crop&ixlib=rb-4.0.3',
      stats: ['-60% coûts infrastructure', '99.9% disponibilité'],
      client: { name: 'Jean Dupont', role: 'CTO', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=40&h=40&auto=format&fit=crop&ixlib=rb-4.0.3' }
    },
    {
      id: 2,
      category: 'security',
      title: 'SOC 24/7 - FinanceSecure',
      description: 'Implémentation d\'un centre de sécurité opérationnel avec monitoring en temps réel et réponse aux incidents.',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&dpr=2',
      stats: ['-95% incidents sécurité', '< 5min temps réponse'],
      client: { name: 'Marie Laurent', role: 'CISO', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&dpr=2' }
    },
    {
      id: 3,
      category: 'development',
      title: 'Plateforme E-commerce - RetailPro',
      description: 'Développement d\'une plateforme e-commerce sur mesure avec intégration ERP et système de recommandation IA.',
      image: 'https://cdn.pixabay.com/photo/2016/11/30/20/58/programming-1873854_1280.png',
      stats: ['+300% conversions', '2.1s temps chargement'],
      client: { name: 'Pierre Martin', role: 'CEO', avatar: 'https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg' }
    }
  ];

  const filteredProjects = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <div className="bg-background font-source-sans">
      {/* Navigation Header */}
      <header className={`bg-white shadow-soft sticky top-0 z-50 transition-all duration-300 ${headerScrolled ? 'bg-white/95 backdrop-blur-sm' : ''}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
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
              <Link to="/" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Accueil</Link>
              <Link to="/about" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">À Propos</Link>
              <Link to="/it_solutions" className="text-primary font-semibold block px-3 py-2 rounded-md text-base">Solutions IT</Link>
              <a href="management_solutions" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Solutions Management</a>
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
              <pattern id="tech-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                <circle cx="5" cy="5" r="0.5" fill="white" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#tech-grid)"/>
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-secondary-500/20 backdrop-blur-sm border border-secondary-400/30 rounded-full px-6 py-2 mb-6">
              <svg className="w-5 h-5 text-secondary-300 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>
              </svg>
              <span className="text-secondary-300 font-inter font-semibold">Solutions IT Avancées</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-inter font-bold text-white mb-6">
              Transformation <span className="text-secondary-300">Digitale</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-200 max-w-3xl mx-auto mb-8">
              Infrastructure technologique moderne, sécurisée et évolutive pour propulser votre entreprise vers l'avenir
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-inter font-bold text-secondary-300 mb-2">200+</div>
              <div className="text-primary-300">Projets IT Réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-inter font-bold text-secondary-300 mb-2">99.9%</div>
              <div className="text-primary-300">Disponibilité Garantie</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-inter font-bold text-secondary-300 mb-2">24/7</div>
              <div className="text-primary-300">Support Technique</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-inter font-bold text-secondary-300 mb-2">50+</div>
              <div className="text-primary-300">Partenaires Tech</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="contact.html" className="bg-secondary-500 text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-secondary-400 transition-all duration-300 transform hover:scale-105">
              Évaluation IT Gratuite
            </a>
            <a href="#portfolio" className="border-2 border-white text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-white hover:text-primary transition-all duration-300">
              Voir Nos Réalisations
            </a>
          </div>
        </div>
      </section>

      {/* Service Catalog Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Catalogue de Services IT
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Solutions complètes pour moderniser, sécuriser et optimiser votre infrastructure technologique
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Infrastructure & Cloud */}
            <div className="card group hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary-400 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-4">Infrastructure & Cloud</h3>
              <p className="text-text-secondary mb-6">Migration cloud, architecture hybride, optimisation des performances et gestion multi-cloud sécurisée.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Migration AWS/Azure/GCP
                </li>
                <li className="flex items-center text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Architecture Microservices
                </li>
                <li className="flex items-center text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Monitoring & Alerting
                </li>
              </ul>
              <a href="contact.html" className="text-secondary-600 font-inter font-semibold hover:text-secondary-500 transition-colors duration-300">
                En savoir plus →
              </a>
            </div>

            {/* Cybersécurité */}
            <div className="card group hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-400 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-4">Cybersécurité</h3>
              <p className="text-text-secondary mb-6">Protection avancée, audit de sécurité, conformité RGPD et gestion des incidents de sécurité.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Audit de Sécurité
                </li>
                <li className="flex items-center text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Conformité RGPD
                </li>
                <li className="flex items-center text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  SOC & Monitoring 24/7
                </li>
              </ul>
              <a href="contact.html" className="text-secondary-600 font-inter font-semibold hover:text-secondary-500 transition-colors duration-300">
                En savoir plus →
              </a>
            </div>

            {/* Développement & Intégration */}
            <div className="card group hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-success-500 rounded-full flex items-center justify-center mb-6 group-hover:bg-success-400 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-4">Développement & Intégration</h3>
              <p className="text-text-secondary mb-6">Applications sur mesure, API, intégration de systèmes et modernisation d'applications legacy.</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Applications Web/Mobile
                </li>
                <li className="flex items-center text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Intégration API/ERP
                </li>
                <li className="flex items-center text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  DevOps & CI/CD
                </li>
              </ul>
              <a href="contact.html" className="text-secondary-600 font-inter font-semibold hover:text-secondary-500 transition-colors duration-300">
                En savoir plus →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Spécifications Techniques
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Technologies de pointe et standards industriels pour des solutions robustes et évolutives
            </p>
          </div>

          {/* Technical Tabs */}
          <div className="max-w-4xl mx-auto">
            <div className="border-b border-primary-200 mb-8">
              <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                <button 
                  className={`tech-tab py-2 px-1 text-sm font-inter font-semibold transition-all duration-300 ${activeTab === 'infrastructure' ? 'active border-b-2 border-secondary-500 text-secondary-600' : 'border-b-2 border-transparent text-text-secondary hover:text-primary hover:border-primary-300'}`}
                  onClick={() => handleTabChange('infrastructure')}
                >
                  Infrastructure
                </button>
                <button 
                  className={`tech-tab py-2 px-1 text-sm font-inter font-semibold transition-all duration-300 ${activeTab === 'security' ? 'active border-b-2 border-secondary-500 text-secondary-600' : 'border-b-2 border-transparent text-text-secondary hover:text-primary hover:border-primary-300'}`}
                  onClick={() => handleTabChange('security')}
                >
                  Sécurité
                </button>
                <button 
                  className={`tech-tab py-2 px-1 text-sm font-inter font-semibold transition-all duration-300 ${activeTab === 'development' ? 'active border-b-2 border-secondary-500 text-secondary-600' : 'border-b-2 border-transparent text-text-secondary hover:text-primary hover:border-primary-300'}`}
                  onClick={() => handleTabChange('development')}
                >
                  Développement
                </button>
                <button 
                  className={`tech-tab py-2 px-1 text-sm font-inter font-semibold transition-all duration-300 ${activeTab === 'monitoring' ? 'active border-b-2 border-secondary-500 text-secondary-600' : 'border-b-2 border-transparent text-text-secondary hover:text-primary hover:border-primary-300'}`}
                  onClick={() => handleTabChange('monitoring')}
                >
                  Monitoring
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="tech-content">
              {/* Infrastructure Tab */}
              {activeTab === 'infrastructure' && (
                <div id="infrastructure-content" className="tab-panel active">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="card">
                      <h4 className="text-lg font-inter font-bold text-primary mb-4">Plateformes Cloud</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Amazon Web Services (AWS)</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Microsoft Azure</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Google Cloud Platform</span>
                          <span className="text-success-600 font-semibold">Avancé</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Infrastructure Hybride</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                      </div>
                    </div>
                    <div className="card">
                      <h4 className="text-lg font-inter font-bold text-primary mb-4">Technologies</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Kubernetes & Docker</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Terraform & Ansible</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">VMware vSphere</span>
                          <span className="text-success-600 font-semibold">Avancé</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Load Balancing</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div id="security-content" className="tab-panel">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="card">
                      <h4 className="text-lg font-inter font-bold text-primary mb-4">Sécurité Réseau</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Firewall Next-Gen</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">VPN & Zero Trust</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">IDS/IPS</span>
                          <span className="text-success-600 font-semibold">Avancé</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">WAF & DDoS Protection</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                      </div>
                    </div>
                    <div className="card">
                      <h4 className="text-lg font-inter font-bold text-primary mb-4">Conformité</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">RGPD/GDPR</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">ISO 27001</span>
                          <span className="text-success-600 font-semibold">Certifié</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">SOC 2 Type II</span>
                          <span className="text-success-600 font-semibold">Avancé</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">PCI DSS</span>
                          <span className="text-success-600 font-semibold">Certifié</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Development Tab */}
              {activeTab === 'development' && (
                <div id="development-content" className="tab-panel">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="card">
                      <h4 className="text-lg font-inter font-bold text-primary mb-4">Langages & Frameworks</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">JavaScript/TypeScript</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Python/Django</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Java/Spring Boot</span>
                          <span className="text-success-600 font-semibold">Avancé</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">React/Vue.js</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                      </div>
                    </div>
                    <div className="card">
                      <h4 className="text-lg font-inter font-bold text-primary mb-4">Bases de Données</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">PostgreSQL</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">MongoDB</span>
                          <span className="text-success-600 font-semibold">Avancé</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Redis</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Elasticsearch</span>
                          <span className="text-success-600 font-semibold">Avancé</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Monitoring Tab */}
              {activeTab === 'monitoring' && (
                <div id="monitoring-content" className="tab-panel">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="card">
                      <h4 className="text-lg font-inter font-bold text-primary mb-4">Outils de Monitoring</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Prometheus & Grafana</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">ELK Stack</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Datadog</span>
                          <span className="text-success-600 font-semibold">Avancé</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">New Relic</span>
                          <span className="text-success-600 font-semibold">Avancé</span>
                        </div>
                      </div>
                    </div>
                    <div className="card">
                      <h4 className="text-lg font-inter font-bold text-primary mb-4">Métriques & Alertes</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Performance APM</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Infrastructure Monitoring</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Log Management</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Alerting & Escalation</span>
                          <span className="text-success-600 font-semibold">Expert</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Partners Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Partenaires Technologiques
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Collaborations stratégiques avec les leaders technologiques mondiaux
            </p>
          </div>

          {/* Partner Logos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-70 hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center justify-center p-4 bg-surface rounded-lg hover:bg-primary-50 transition-colors duration-300">
              <img src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=150&h=80&auto=format&fit=crop&ixlib=rb-4.0.3" alt="AWS Partner" className="h-12 object-contain filter grayscale hover:grayscale-0 transition-all duration-300" loading="lazy" />
            </div>
            <div className="flex items-center justify-center p-4 bg-surface rounded-lg hover:bg-primary-50 transition-colors duration-300">
              <img src="https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=150&h=80&dpr=2" alt="Microsoft Partner" className="h-12 object-contain filter grayscale hover:grayscale-0 transition-all duration-300" loading="lazy" />
            </div>
            <div className="flex items-center justify-center p-4 bg-surface rounded-lg hover:bg-primary-50 transition-colors duration-300">
              <img src="https://cdn.pixabay.com/photo/2015/05/26/09/37/paypal-784404_1280.png" alt="Google Cloud Partner" className="h-12 object-contain filter grayscale hover:grayscale-0 transition-all duration-300" loading="lazy" />
            </div>
            <div className="flex items-center justify-center p-4 bg-surface rounded-lg hover:bg-primary-50 transition-colors duration-300">
              <img src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=150&h=80&auto=format&fit=crop&ixlib=rb-4.0.3" alt="VMware Partner" className="h-12 object-contain filter grayscale hover:grayscale-0 transition-all duration-300" loading="lazy" />
            </div>
            <div className="flex items-center justify-center p-4 bg-surface rounded-lg hover:bg-primary-50 transition-colors duration-300">
              <img src="https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=150&h=80&dpr=2" alt="Cisco Partner" className="h-12 object-contain filter grayscale hover:grayscale-0 transition-all duration-300" loading="lazy" />
            </div>
            <div className="flex items-center justify-center p-4 bg-surface rounded-lg hover:bg-primary-50 transition-colors duration-300">
              <img src="https://cdn.pixabay.com/photo/2015/05/26/09/37/paypal-784404_1280.png" alt="Oracle Partner" className="h-12 object-contain filter grayscale hover:grayscale-0 transition-all duration-300" loading="lazy" />
            </div>
          </div>

          {/* Partnership Benefits */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-2">Certifications Officielles</h3>
              <p className="text-text-secondary">Équipe certifiée sur toutes les technologies partenaires</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-2">Accès Privilégié</h3>
              <p className="text-text-secondary">Support technique prioritaire et ressources exclusives</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-2">Tarifs Préférentiels</h3>
              <p className="text-text-secondary">Économies répercutées sur nos clients finaux</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Réalisations IT
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
              Découvrez nos projets de transformation digitale et leurs impacts mesurables
            </p>

            {/* Portfolio Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button 
                className={`portfolio-filter px-6 py-2 rounded-full font-inter font-semibold transition-all duration-300 ${activeFilter === 'all' ? 'active bg-secondary-500 text-white hover:bg-secondary-400' : 'bg-white text-text-secondary border border-primary-200 hover:bg-primary-50 hover:text-primary'}`}
                onClick={() => handleFilterChange('all')}
              >
                Tous les Projets
              </button>
              <button 
                className={`portfolio-filter px-6 py-2 rounded-full font-inter font-semibold transition-all duration-300 ${activeFilter === 'cloud' ? 'active bg-secondary-500 text-white hover:bg-secondary-400' : 'bg-white text-text-secondary border border-primary-200 hover:bg-primary-50 hover:text-primary'}`}
                onClick={() => handleFilterChange('cloud')}
              >
                Cloud Migration
              </button>
              <button 
                className={`portfolio-filter px-6 py-2 rounded-full font-inter font-semibold transition-all duration-300 ${activeFilter === 'security' ? 'active bg-secondary-500 text-white hover:bg-secondary-400' : 'bg-white text-text-secondary border border-primary-200 hover:bg-primary-50 hover:text-primary'}`}
                onClick={() => handleFilterChange('security')}
              >
                Cybersécurité
              </button>
              <button 
                className={`portfolio-filter px-6 py-2 rounded-full font-inter font-semibold transition-all duration-300 ${activeFilter === 'development' ? 'active bg-secondary-500 text-white hover:bg-secondary-400' : 'bg-white text-text-secondary border border-primary-200 hover:bg-primary-50 hover:text-primary'}`}
                onClick={() => handleFilterChange('development')}
              >
                Développement
              </button>
            </div>
          </div>

          {/* Portfolio Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="portfolio-item card group hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="relative overflow-hidden rounded-lg mb-6">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" 
                    loading="lazy" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <span className={`text-white px-3 py-1 rounded-full text-sm font-inter font-semibold ${project.category === 'cloud' ? 'bg-secondary-500' : project.category === 'security' ? 'bg-accent-500' : 'bg-success-500'}`}>
                      {project.category === 'cloud' ? 'Cloud Migration' : project.category === 'security' ? 'Cybersécurité' : 'Développement'}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-inter font-bold text-primary mb-3">{project.title}</h3>
                <p className="text-text-secondary mb-4">{project.description}</p>
                <div className="flex items-center justify-between mb-4">
                  {project.stats.map((stat, i) => (
                    <div key={i} className="text-sm text-text-secondary">
                      {stat}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <img src={project.client.avatar} alt={project.client.name} className="w-8 h-8 rounded-full object-cover mr-2" loading="lazy" />
                    <span className="text-sm text-text-secondary">{project.client.name}, {project.client.role}</span>
                  </div>
                  <a href="contact.html" className="text-secondary-600 font-inter font-semibold hover:text-secondary-500 transition-colors duration-300">
                    Voir le cas →
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* View All Projects Button */}
          <div className="text-center mt-12">
            <a href="contact.html" className="btn-secondary">
              Voir Tous Nos Projets
            </a>
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Témoignages Clients IT
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Découvrez l'impact de nos solutions IT sur la transformation de nos clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Video Testimonial */}
            <div className="relative">
              <div className="video-frame relative bg-gradient-to-r from-secondary-600 to-accent-600 p-1 rounded-xl shadow-2xl">
                <div className="bg-black rounded-lg overflow-hidden">
                  <div className="relative aspect-video">
                    <video className="w-full h-full object-cover" controls poster="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&h=600&auto=format&fit=crop&ixlib=rb-4.0.3">
                      <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4" type="video/mp4" />
                      <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&h=600&auto=format&fit=crop&ixlib=rb-4.0.3" alt="Témoignage Client IT" className="w-full h-full object-cover" loading="lazy" />
                    </video>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Content */}
            <div>
              <div className="mb-6">
                <svg className="w-12 h-12 text-secondary-400 mb-4" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm12 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z"/>
                </svg>
                <blockquote className="text-xl md:text-2xl text-text-primary font-inter italic mb-6">
                  "La migration de notre infrastructure vers le cloud avec Leoniz a été un tournant. Nous avons non seulement réduit nos coûts de 60%, mais aussi gagné en agilité et en sécurité. Leur expertise technique et leur accompagnement ont été exceptionnels."
                </blockquote>
              </div>
              
              <div className="flex items-center mb-6">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=80&h=80&auto=format&fit=crop&ixlib=rb-4.0.3" alt="Jean Dupont" className="w-16 h-16 rounded-full object-cover mr-4" loading="lazy" />
                <div>
                  <h4 className="font-inter font-bold text-primary text-lg">Jean Dupont</h4>
                  <p className="text-text-secondary">Directeur Technique, TechCorp</p>
                  <div className="flex text-accent-500 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                </div>
              </div>

              {/* Key Results */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-success-50 p-4 rounded-lg">
                  <div className="text-2xl font-inter font-bold text-success-600 mb-1">-60%</div>
                  <div className="text-sm text-success-700">Réduction des coûts</div>
                </div>
                <div className="bg-secondary-50 p-4 rounded-lg">
                  <div className="text-2xl font-inter font-bold text-secondary-600 mb-1">99.9%</div>
                  <div className="text-sm text-secondary-700">Disponibilité système</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IT Readiness Assessment CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-white mb-6">
              Évaluez Votre Maturité IT
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Obtenez une analyse complète de votre infrastructure IT et découvrez les opportunités d'optimisation avec notre évaluation gratuite.
            </p>
          </div>

          {/* Assessment Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6">
              <div className="w-12 h-12 bg-secondary-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                </svg>
              </div>
              <h3 className="text-lg font-inter font-bold text-white mb-2">Audit Complet</h3>
              <p className="text-primary-200 text-sm">Infrastructure, sécurité, performance et conformité</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6">
              <div className="w-12 h-12 bg-accent-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                </svg>
              </div>
              <h3 className="text-lg font-inter font-bold text-white mb-2">Recommandations</h3>
              <p className="text-primary-200 text-sm">Plan d'action personnalisé avec priorités</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6">
              <div className="w-12 h-12 bg-success-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
                </svg>
              </div>
              <h3 className="text-lg font-inter font-bold text-white mb-2">ROI Estimé</h3>
              <p className="text-primary-200 text-sm">Calcul des économies potentielles</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="contact.html" className="bg-white text-primary px-8 py-4 rounded-lg font-inter font-semibold hover:bg-primary-50 transition-all duration-300 transform hover:scale-105">
              Démarrer l'Évaluation Gratuite
            </a>
            <Link to="/about" className="border-2 border-white text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-white hover:text-primary transition-all duration-300">
              En Savoir Plus
            </Link>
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
                <li><Link to="/it_solutions" className="text-secondary-400 font-semibold">Solutions IT</Link></li>
                <li><a href="management_solutions.html" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Solutions Management</a></li>
                <li><a href="csr_consulting.html" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Conseil RSE</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-lg font-inter font-semibold mb-4">Entreprise</h3>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">À Propos</Link></li>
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

export default LeonizITSolutions;