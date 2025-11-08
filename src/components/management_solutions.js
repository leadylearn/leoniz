import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ManagementSolutions = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ROI Calculator states
  const [employees, setEmployees] = useState(150);
  const [revenue, setRevenue] = useState(5000000);
  const [inefficiency, setInefficiency] = useState(25);
  const [hourlyCost, setHourlyCost] = useState(45);
  const [annualCost, setAnnualCost] = useState('393,750');
  const [potentialSavings, setPotentialSavings] = useState('157,500');
  const [investment, setInvestment] = useState('75,000');
  const [roi, setRoi] = useState(110);
  const [payback, setPayback] = useState(5.7);

  const calculateROI = () => {
    const workingHoursPerYear = 1800;
    const improvementRate = 0.4;
    const totalLaborCost = employees * hourlyCost * workingHoursPerYear;
    const annualInefficiencyCost = totalLaborCost * (inefficiency / 100);
    const potentialSavingsCalc = annualInefficiencyCost * improvementRate;
    const estimatedInvestmentCalc = Math.max(potentialSavingsCalc * 0.3, 25000);
    const netBenefit = potentialSavingsCalc - estimatedInvestmentCalc;
    const roiCalc = (netBenefit / estimatedInvestmentCalc) * 100;
    const paybackMonths = (estimatedInvestmentCalc / (potentialSavingsCalc / 12));

    setAnnualCost(annualInefficiencyCost.toLocaleString('fr-FR'));
    setPotentialSavings(potentialSavingsCalc.toLocaleString('fr-FR'));
    setInvestment(estimatedInvestmentCalc.toLocaleString('fr-FR'));
    setRoi(Math.round(roiCalc));
    setPayback(paybackMonths.toFixed(1));
  };

  useEffect(() => {
    calculateROI();
  }, [employees, revenue, inefficiency, hourlyCost]);

  // Intersection Observer for animations (optional, simplified)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.card, section').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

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
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-text-secondary hover:text-primary p-2">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <div className={`md:hidden ${isMobileMenuOpen ? '' : 'hidden'}`}>
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-primary-200">
              <a href="homepage.html" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Accueil</a>
              <a href="about.html" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">À Propos</a>
              <a href="it_solutions.html" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Solutions IT</a>
              <a href="management_solutions.html" className="text-primary font-semibold block px-3 py-2 rounded-md text-base bg-primary-50">Solutions Management</a>
              <a href="csr_consulting.html" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Conseil RSE</a>
              <a href="contact.html" className="btn-primary mt-2 inline-block">Contact</a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-accent-900 via-accent-800 to-primary-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="management-grid" width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M 8 0 L 0 0 0 8" fill="none" stroke="white" strokeWidth="0.3"/>
                <circle cx="4" cy="4" r="0.5" fill="white" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#management-grid)"/>
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-2 mb-6">
              <svg className="w-5 h-5 text-accent-300 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
              <span className="text-white font-inter font-semibold">Solutions Management</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-inter font-bold text-white mb-6">
              Optimisation des <span className="text-accent-300">Processus</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-200 max-w-3xl mx-auto mb-8">
              Transformation organisationnelle mesurable avec méthodologies éprouvées et ROI quantifiable
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-inter font-bold text-accent-300 mb-2">40%</div>
              <p className="text-primary-200">Amélioration moyenne de l'efficacité</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-inter font-bold text-accent-300 mb-2">6 mois</div>
              <p className="text-primary-200">Délai moyen de transformation</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-inter font-bold text-accent-300 mb-2">€2.5M</div>
              <p className="text-primary-200">Économies moyennes générées</p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Notre Méthodologie Éprouvée
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Approche structurée en 5 phases pour une transformation organisationnelle durable
            </p>
          </div>

          {/* Process Flow */}
          <div className="relative">
            {/* Desktop Process Flow */}
            <div className="hidden lg:block">
              <div className="flex items-center justify-between mb-8">
                <div className="flex-1 h-1 bg-primary-200 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent to-secondary rounded-full"></div>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-8">
                {/* Phase 1 */}
                <div className="text-center group">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-inter font-semibold text-primary mb-2">Diagnostic</h3>
                  <p className="text-sm text-text-secondary">Analyse complète des processus existants</p>
                </div>

                {/* Phase 2 */}
                <div className="text-center group">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-inter font-semibold text-primary mb-2">Stratégie</h3>
                  <p className="text-sm text-text-secondary">Définition des objectifs et plan d'action</p>
                </div>

                {/* Phase 3 */}
                <div className="text-center group">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-inter font-semibold text-primary mb-2">Optimisation</h3>
                  <p className="text-sm text-text-secondary">Refonte des processus et workflows</p>
                </div>

                {/* Phase 4 */}
                <div className="text-center group">
                  <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-inter font-semibold text-primary mb-2">Déploiement</h3>
                  <p className="text-sm text-text-secondary">Mise en œuvre progressive et formation</p>
                </div>

                {/* Phase 5 */}
                <div className="text-center group">
                  <div className="w-16 h-16 bg-warning rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-inter font-semibold text-primary mb-2">Suivi</h3>
                  <p className="text-sm text-text-secondary">Mesure des performances et ajustements</p>
                </div>
              </div>
            </div>

            {/* Mobile Process Flow */}
            <div className="lg:hidden space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-inter font-semibold text-primary mb-1">1. Diagnostic</h3>
                  <p className="text-text-secondary">Analyse complète des processus existants et identification des points d'amélioration</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-inter font-semibold text-primary mb-1">2. Stratégie</h3>
                  <p className="text-text-secondary">Définition des objectifs, KPIs et plan d'action détaillé</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-inter font-semibold text-primary mb-1">3. Optimisation</h3>
                  <p className="text-text-secondary">Refonte des processus, workflows et systèmes organisationnels</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-inter font-semibold text-primary mb-1">4. Déploiement</h3>
                  <p className="text-text-secondary">Mise en œuvre progressive avec formation et accompagnement</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-warning rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-inter font-semibold text-primary mb-1">5. Suivi</h3>
                  <p className="text-text-secondary">Mesure des performances et ajustements continus</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Calculateur ROI Interactif
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Estimez le retour sur investissement de votre transformation organisationnelle
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Calculator Form */}
              <div className="card">
                <h3 className="text-xl font-inter font-semibold text-primary mb-6">Paramètres de votre entreprise</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-inter font-semibold text-primary mb-2">Nombre d'employés</label>
                    <input
                      type="number"
                      value={employees}
                      onChange={(e) => setEmployees(parseInt(e.target.value) || 0)}
                      className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Ex: 150"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-inter font-semibold text-primary mb-2">Chiffre d'affaires annuel (€)</label>
                    <input
                      type="number"
                      value={revenue}
                      onChange={(e) => setRevenue(parseInt(e.target.value) || 0)}
                      className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Ex: 5000000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-inter font-semibold text-primary mb-2">Temps perdu par processus inefficaces (%)</label>
                    <input
                      type="range"
                      min="5"
                      max="50"
                      value={inefficiency}
                      onChange={(e) => setInefficiency(parseInt(e.target.value))}
                      className="w-full h-2 bg-primary-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-sm text-text-secondary mt-1">
                      <span>5%</span>
                      <span className="font-semibold text-primary">{inefficiency}%</span>
                      <span>50%</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-inter font-semibold text-primary mb-2">Coût horaire moyen (€)</label>
                    <input
                      type="number"
                      value={hourlyCost}
                      onChange={(e) => setHourlyCost(parseInt(e.target.value) || 0)}
                      className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Ex: 45"
                    />
                  </div>

                  <button onClick={calculateROI} className="w-full btn-accent">
                    Calculer le ROI
                  </button>
                </div>
              </div>

              {/* Results Display */}
              <div className="card bg-gradient-to-br from-primary-50 to-secondary-50">
                <h3 className="text-xl font-inter font-semibold text-primary mb-6">Résultats de l'analyse</h3>
                
                <div className="space-y-6">
                  <div className="bg-white rounded-lg p-4 border border-primary-200">
                    <div className="text-sm text-text-secondary mb-1">Coût annuel des inefficacités</div>
                    <div className="text-2xl font-inter font-bold text-error">€ {annualCost}</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-primary-200">
                    <div className="text-sm text-text-secondary mb-1">Économies potentielles (40% d'amélioration)</div>
                    <div className="text-2xl font-inter font-bold text-success">€ {potentialSavings}</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-primary-200">
                    <div className="text-sm text-text-secondary mb-1">Investissement estimé</div>
                    <div className="text-2xl font-inter font-bold text-accent">€ {investment}</div>
                  </div>

                  <div className="bg-gradient-to-r from-success to-secondary rounded-lg p-4 text-white">
                    <div className="text-sm opacity-90 mb-1">ROI sur 12 mois</div>
                    <div className="text-3xl font-inter font-bold">{roi}%</div>
                    <div className="text-sm opacity-90 mt-1">Retour sur investissement en <span className="font-semibold">{payback} mois</span></div>
                  </div>

                  <div className="text-center">
                    <a href="contact.html" className="btn-primary">
                      Planifier une Consultation
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Études de Cas Détaillées
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Découvrez comment nos solutions ont transformé des organisations
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Case Study 1 */}
            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="aspect-video rounded-lg overflow-hidden mb-6">
                <img
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Transformation ManufacturingCorp"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
                  }}
                />
              </div>
              
              <div className="flex items-center mb-4">
                <img
                  src="https://cdn.pixabay.com/photo/2016/11/18/19/07/gear-1836330_1280.png"
                  alt="ManufacturingCorp Logo"
                  className="w-12 h-12 rounded-full object-cover mr-4"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
                  }}
                />
                <div>
                  <h3 className="text-xl font-inter font-semibold text-primary">ManufacturingCorp</h3>
                  <p className="text-text-secondary">Industrie manufacturière • 800 employés</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-inter font-semibold text-primary mb-2">Défi</h4>
                <p className="text-text-secondary mb-4">Processus de production fragmentés, délais de livraison imprévisibles et coûts opérationnels élevés.</p>
                
                <h4 className="font-inter font-semibold text-primary mb-2">Solution</h4>
                <p className="text-text-secondary mb-4">Refonte complète des workflows de production avec intégration IT et formation des équipes.</p>
              </div>

              {/* Before/After Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-error-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-text-secondary mb-1">Avant</div>
                  <div className="text-lg font-inter font-bold text-error">28 jours</div>
                  <div className="text-xs text-text-secondary">Délai moyen</div>
                </div>
                <div className="bg-success-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-text-secondary mb-1">Après</div>
                  <div className="text-lg font-inter font-bold text-success">16 jours</div>
                  <div className="text-xs text-text-secondary">Délai moyen</div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-2xl font-inter font-bold text-success">+43% efficacité</div>
                <button className="text-primary hover:text-secondary transition-colors duration-300 font-inter font-semibold">
                  Voir les détails →
                </button>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="aspect-video rounded-lg overflow-hidden mb-6">
                <img
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.0.3"
                  alt="Transformation ServicePlus"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
                  }}
                />
              </div>
              
              <div className="flex items-center mb-4">
                <img
                  src="https://cdn.pixabay.com/photo/2017/01/13/01/22/desktop-1976924_1280.png"
                  alt="ServicePlus Logo"
                  className="w-12 h-12 rounded-full object-cover mr-4"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
                  }}
                />
                <div>
                  <h3 className="text-xl font-inter font-semibold text-primary">ServicePlus</h3>
                  <p className="text-text-secondary">Services financiers • 350 employés</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-inter font-semibold text-primary mb-2">Défi</h4>
                <p className="text-text-secondary mb-4">Processus client complexes, temps de traitement longs et satisfaction client en baisse.</p>
                
                <h4 className="font-inter font-semibold text-primary mb-2">Solution</h4>
                <p className="text-text-secondary mb-4">Digitalisation des processus client et réorganisation des équipes de service.</p>
              </div>

              {/* Before/After Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-error-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-text-secondary mb-1">Avant</div>
                  <div className="text-lg font-inter font-bold text-error">6.2/10</div>
                  <div className="text-xs text-text-secondary">Satisfaction client</div>
                </div>
                <div className="bg-success-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-text-secondary mb-1">Après</div>
                  <div className="text-lg font-inter font-bold text-success">8.7/10</div>
                  <div className="text-xs text-text-secondary">Satisfaction client</div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-2xl font-inter font-bold text-success">+40% satisfaction</div>
                <button className="text-primary hover:text-secondary transition-colors duration-300 font-inter font-semibold">
                  Voir les détails →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Témoignages Vidéo
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Nos clients partagent leur expérience de transformation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Video Testimonial 1 */}
            <div className="video-frame relative bg-gradient-to-r from-accent-600 to-primary-600 p-1 rounded-xl shadow-2xl">
              <div className="bg-black rounded-lg overflow-hidden">
                <div className="relative aspect-video">
                  <video className="w-full h-full object-cover" controls>
                    <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4" type="video/mp4" />
                    <img
                      src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&dpr=2"
                      alt="Témoignage Marie Dubois"
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
                      }}
                    />
                  </video>
                  <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg p-3 text-white">
                    <h4 className="font-inter font-semibold">Marie Dubois</h4>
                    <p className="text-sm opacity-90">Directrice Opérations, LogisticsPro</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Testimonial 2 */}
            <div className="video-frame relative bg-gradient-to-r from-secondary-600 to-success-600 p-1 rounded-xl shadow-2xl">
              <div className="bg-black rounded-lg overflow-hidden">
                <div className="relative aspect-video">
                  <video className="w-full h-full object-cover" controls>
                    <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4" type="video/mp4" />
                    <img
                      src="https://cdn.pixabay.com/photo/2020/04/06/13/37/coffee-5009730_1280.jpg"
                      alt="Témoignage Thomas Martin"
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
                      }}
                    />
                  </video>
                  <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg p-3 text-white">
                    <h4 className="font-inter font-semibold">Thomas Martin</h4>
                    <p className="text-sm opacity-90">CEO, InnovateGroup</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-accent to-primary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-inter font-bold text-white mb-6">
            Prêt à Optimiser Vos Processus ?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Découvrez comment nos solutions de management peuvent transformer votre organisation avec des résultats mesurables en 6 mois.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="contact.html" className="bg-white text-primary px-8 py-4 rounded-lg font-inter font-semibold hover:bg-primary-50 transition-all duration-300 transform hover:scale-105">
              Consultation Gratuite
            </a>
            <a href="about.html" className="border-2 border-white text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-white hover:text-primary transition-all duration-300">
              Notre Expertise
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
                <li><a href="management_solutions.html" className="text-secondary-400 font-semibold">Solutions Management</a></li>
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

export default ManagementSolutions;