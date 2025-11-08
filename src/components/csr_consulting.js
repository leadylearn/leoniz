import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CSRConsulting = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Assessment Tool State
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const assessmentQuestions = [
    {
      question: "Votre entreprise dispose-t-elle d'une politique RSE formalisée ?",
      answers: [
        { text: "Oui, avec des objectifs mesurables et un reporting régulier", value: 3 },
        { text: "Oui, mais sans suivi systématique", value: 2 },
        { text: "En cours de développement", value: 1 },
        { text: "Non, pas encore", value: 0 }
      ]
    },
    {
      question: "Comment mesurez-vous votre impact environnemental ?",
      answers: [
        { text: "Bilan carbone complet avec plan d'action", value: 3 },
        { text: "Suivi de quelques indicateurs clés", value: 2 },
        { text: "Mesures ponctuelles", value: 1 },
        { text: "Aucune mesure actuellement", value: 0 }
      ]
    },
    {
      question: "Votre entreprise est-elle conforme aux réglementations RSE européennes ?",
      answers: [
        { text: "Totalement conforme avec audit externe", value: 3 },
        { text: "Largement conforme", value: 2 },
        { text: "Partiellement conforme", value: 1 },
        { text: "Non conforme", value: 0 }
      ]
    },
    {
      question: "Comment intégrez-vous les enjeux sociaux dans votre stratégie ?",
      answers: [
        { text: "Stratégie sociale intégrée avec KPIs", value: 3 },
        { text: "Actions sociales régulières", value: 2 },
        { text: "Initiatives ponctuelles", value: 1 },
        { text: "Pas d'intégration formelle", value: 0 }
      ]
    },
    {
      question: "Votre gouvernance intègre-t-elle les enjeux RSE ?",
      answers: [
        { text: "Comité RSE au niveau direction", value: 3 },
        { text: "Responsable RSE dédié", value: 2 },
        { text: "Référent RSE à temps partiel", value: 1 },
        { text: "Pas de gouvernance RSE", value: 0 }
      ]
    }
  ];

  const handleNext = () => {
    const selected = document.querySelector(`input[name="q${currentQuestion}"]:checked`);
    if (!selected) {
      alert('Veuillez sélectionner une réponse');
      return;
    }

    const newAnswers = [...answers];
    newAnswers[currentQuestion] = parseInt(selected.value);
    setAnswers(newAnswers);

    if (currentQuestion < assessmentQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const totalScore = newAnswers.reduce((sum, val) => sum + val, 0);
      const maxScore = assessmentQuestions.length * 3;
      setScore(Math.round((totalScore / maxScore) * 100));
      setShowResults(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const restartAssessment = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
  };

  useEffect(() => {
    if (showResults) {
      // Logic for results based on score
      let title, description, strengths, improvements;
      if (score >= 80) {
        title = "Excellence RSE";
        description = "Votre entreprise démontre une maturité RSE exceptionnelle avec des pratiques exemplaires.";
        strengths = ["Gouvernance RSE structurée", "Mesure d'impact systématique", "Conformité réglementaire"];
        improvements = ["Optimisation continue", "Innovation durable", "Leadership sectoriel"];
      } else if (score >= 60) {
        title = "Maturité RSE Avancée";
        description = "Votre entreprise a développé de solides fondations RSE avec des axes d'amélioration identifiés.";
        strengths = ["Politique RSE formalisée", "Indicateurs de suivi", "Engagement équipes"];
        improvements = ["Mesure d'impact étendue", "Conformité réglementaire", "Intégration stratégique"];
      } else if (score >= 40) {
        title = "RSE en Développement";
        description = "Votre entreprise a initié sa démarche RSE avec un potentiel d'amélioration significatif.";
        strengths = ["Sensibilisation RSE", "Premières actions", "Volonté d'amélioration"];
        improvements = ["Formalisation politique", "Mesure d'impact", "Gouvernance RSE"];
      } else {
        title = "Démarrage RSE";
        description = "Votre entreprise est au début de son parcours RSE avec de nombreuses opportunités à saisir.";
        strengths = ["Prise de conscience", "Potentiel d'amélioration", "Opportunités multiples"];
        improvements = ["Politique RSE", "Mesure d'impact", "Conformité réglementaire"];
      }
      // You can set these to state if needed for rendering
    }
  }, [showResults, score]);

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
              <a href="management_solutions.html" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Solutions Management</a>
              <a href="csr_consulting.html" className="text-primary font-semibold block px-3 py-2 rounded-md text-base bg-primary-50">Conseil RSE</a>
              <a href="contact.html" className="btn-primary mt-2 inline-block">Contact</a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-success-600 via-success-700 to-primary-800 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="sustainability-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="1" fill="white" opacity="0.3"/>
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.3"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#sustainability-grid)"/>
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-success-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"/>
                  </svg>
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-inter font-bold text-white mb-2">
                    Conseil <span className="text-success-300">RSE</span>
                  </h1>
                  <p className="text-xl text-success-100">Responsabilité Sociale & Durabilité</p>
                </div>
              </div>
              
              <p className="text-lg text-success-100 mb-8 leading-relaxed">
                Transformez votre impact environnemental et social avec nos frameworks de durabilité, 
                outils de mesure d'impact et expertise en conformité réglementaire européenne.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-success-700 px-8 py-4 rounded-lg font-inter font-semibold hover:bg-success-50 transition-all duration-300 transform hover:scale-105">
                  Évaluation Gratuite
                </button>
                <a href="contact.html" className="border-2 border-white text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-white hover:text-success-700 transition-all duration-300 text-center">
                  Consultation Expert
                </a>
              </div>
            </div>

            <div className="relative">
              {/* Video Container */}
              <div className="video-frame relative bg-gradient-to-r from-success-600 to-success-500 p-1 rounded-xl shadow-2xl">
                <div className="bg-black rounded-lg overflow-hidden">
                  <div className="relative aspect-video">
                    <video className="w-full h-full object-cover" muted autoPlay loop>
                      <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4" type="video/mp4" />
                      <img src="https://images.pexels.com/photos/9324336/pexels-photo-9324336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Conseil RSE Durable" className="w-full h-full object-cover" loading="lazy" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end">
                      <div className="p-6 text-white">
                        <h3 className="text-xl font-inter font-bold mb-2">Transformation Durable</h3>
                        <p className="opacity-90">Impact mesurable et conformité européenne</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Frameworks Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Frameworks de Conformité
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Expertise approfondie en réglementation européenne et standards internationaux
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* GDPR Compliance */}
            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-200 transition-colors duration-300">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-4 text-center">Conformité RGPD</h3>
              <p className="text-text-secondary text-center mb-6">
                Mise en conformité complète avec le Règlement Général sur la Protection des Données européen.
              </p>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Audit de conformité
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Politiques de protection
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Formation équipes
                </li>
              </ul>
            </div>

            {/* ISO Standards */}
            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary-200 transition-colors duration-300">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-4 text-center">Standards ISO</h3>
              <p className="text-text-secondary text-center mb-6">
                Certification et mise en œuvre des standards ISO 14001, 26000 et 50001 pour la durabilité.
              </p>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  ISO 14001 Environnement
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  ISO 26000 RSE
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  ISO 50001 Énergie
                </li>
              </ul>
            </div>

            {/* EU Taxonomy */}
            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-success-200 transition-colors duration-300">
                <svg className="w-8 h-8 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-4 text-center">Taxonomie UE</h3>
              <p className="text-text-secondary text-center mb-6">
                Alignement avec la taxonomie européenne pour les activités économiques durables.
              </p>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Classification activités
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Reporting CSRD
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-success-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  Financement vert
                </li>
              </ul>
            </div>
          </div>

          {/* Certification Badges */}
          <div className="bg-surface rounded-xl p-8">
            <h3 className="text-2xl font-inter font-bold text-primary mb-8 text-center">
              Certifications & Partenariats Européens
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-soft mb-3">
                  <img src="https://cdn.pixabay.com/photo/2016/12/27/21/03/logo-1934450_1280.png" alt="Certification GDPR" className="w-12 h-12 object-contain" loading="lazy" />
                </div>
                <span className="text-sm font-inter font-semibold text-text-secondary">GDPR Certified</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-soft mb-3">
                  <img src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=100&h=100&auto=format&fit=crop&ixlib=rb-4.0.3" alt="ISO 14001" className="w-12 h-12 object-contain" loading="lazy" />
                </div>
                <span className="text-sm font-inter font-semibold text-text-secondary">ISO 14001</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-soft mb-3">
                  <img src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2" alt="EU Partnership" className="w-12 h-12 object-contain" loading="lazy" />
                </div>
                <span className="text-sm font-inter font-semibold text-text-secondary">EU Partner</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-soft mb-3">
                  <img src="https://cdn.pixabay.com/photo/2017/06/10/07/18/list-2389219_1280.png" alt="French Business" className="w-12 h-12 object-contain" loading="lazy" />
                </div>
                <span className="text-sm font-inter font-semibold text-text-secondary">Certifié FR</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Assessment Tool */}
      <section id="assessment-section" className="py-20 bg-gradient-to-br from-success-50 to-primary-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Évaluation RSE Interactive
            </h2>
            <p className="text-xl text-text-secondary">
              Analysez votre maturité RSE et identifiez vos axes d'amélioration
            </p>
          </div>

          <div className="card max-w-2xl mx-auto">
            {!showResults ? (
              <div id="assessment-form">
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-inter font-semibold text-primary">Question {currentQuestion + 1} sur 5</h3>
                    <div className="w-32 bg-primary-200 rounded-full h-2">
                      <div className="bg-success-500 h-2 rounded-full transition-all duration-300" style={{ width: `${((currentQuestion + 1) / assessmentQuestions.length) * 100}%` }}></div>
                    </div>
                  </div>
                  
                  <div id="question-container">
                    <h4 className="text-xl font-inter font-semibold text-primary mb-6">
                      {assessmentQuestions[currentQuestion].question}
                    </h4>
                    
                    <div className="space-y-3" id="answers-container">
                      {assessmentQuestions[currentQuestion].answers.map((answer, index) => (
                        <label key={index} className="flex items-center p-4 border border-primary-200 rounded-lg hover:bg-primary-50 cursor-pointer transition-colors duration-300">
                          <input type="radio" name={`q${currentQuestion}`} value={answer.value} className="mr-4 text-success-500" />
                          <span className="text-text-primary">{answer.text}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <button 
                    onClick={handlePrev}
                    disabled={currentQuestion === 0}
                    className={`px-6 py-3 border border-primary-300 text-primary rounded-lg font-inter font-semibold hover:bg-primary-50 transition-colors duration-300 ${currentQuestion === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    Précédent
                  </button>
                  <button onClick={handleNext} className="btn-primary">
                    {currentQuestion === assessmentQuestions.length - 1 ? 'Voir les Résultats' : 'Suivant'}
                  </button>
                </div>
              </div>
            ) : (
              <div id="assessment-results">
                <div className="text-center mb-8">
                  <div className="w-32 h-32 mx-auto mb-6 relative">
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                      <path className="text-primary-200" stroke="currentColor" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                      <path className="text-success-500" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray={`${score}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-inter font-bold text-primary">{score}%</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-inter font-bold text-primary mb-4">Votre Niveau RSE</h3>
                  <p className="text-text-secondary mb-8">Description personnalisée de votre maturité RSE</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-success-50 p-6 rounded-lg">
                    <h4 className="font-inter font-semibold text-success-700 mb-3">Points Forts</h4>
                    <ul className="space-y-2 text-sm text-success-600">
                      {/* Dynamic content based on score */}
                      <li><span className="text-success-600">✓</span> Gouvernance RSE structurée</li>
                      <li><span className="text-success-600">✓</span> Mesure d'impact systématique</li>
                      <li><span className="text-success-600">✓</span> Conformité réglementaire</li>
                    </ul>
                  </div>
                  <div className="bg-warning-50 p-6 rounded-lg">
                    <h4 className="font-inter font-semibold text-warning-700 mb-3">Axes d'Amélioration</h4>
                    <ul className="space-y-2 text-sm text-warning-600">
                      {/* Dynamic content based on score */}
                      <li><span className="text-warning-600">→</span> Optimisation continue</li>
                      <li><span className="text-warning-600">→</span> Innovation durable</li>
                      <li><span className="text-warning-600">→</span> Leadership sectoriel</li>
                    </ul>
                  </div>
                </div>

                <div className="text-center">
                  <a href="contact.html" className="btn-primary mr-4">
                    Consultation Personnalisée
                  </a>
                  <button onClick={restartAssessment} className="border border-primary-300 text-primary px-6 py-3 rounded-lg font-inter font-semibold hover:bg-primary-50 transition-colors duration-300">
                    Refaire l'Évaluation
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Impact Measurement Dashboard */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Mesure d'Impact & Tableaux de Bord
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Visualisez et suivez vos performances RSE avec nos outils de mesure avancés
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-inter font-bold text-primary mb-6">
                Dashboard RSE Intégré
              </h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                Notre plateforme de mesure d'impact vous permet de suivre en temps réel vos indicateurs RSE, 
                de générer des rapports conformes aux standards européens et d'identifier les opportunités d'amélioration.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-success-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-4 h-4 text-success-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span className="text-text-primary">Indicateurs KPI personnalisés</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-success-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-4 h-4 text-success-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span className="text-text-primary">Reporting automatisé CSRD</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-success-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-4 h-4 text-success-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span className="text-text-primary">Analyse prédictive d'impact</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-success-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-4 h-4 text-success-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span className="text-text-primary">Benchmarking sectoriel</span>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-xl p-8">
              <h4 className="text-lg font-inter font-semibold text-primary mb-6">Exemple de Métriques RSE</h4>
              
              {/* Carbon Footprint */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-inter font-semibold text-text-primary">Empreinte Carbone</span>
                  <span className="text-sm text-success-600 font-semibold">-15% vs 2024</span>
                </div>
                <div className="w-full bg-primary-200 rounded-full h-3">
                  <div className="bg-success-500 h-3 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-text-secondary mt-1">
                  <span>0 tCO2e</span>
                  <span>1,250 tCO2e</span>
                </div>
              </div>

              {/* Energy Efficiency */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-inter font-semibold text-text-primary">Efficacité Énergétique</span>
                  <span className="text-sm text-success-600 font-semibold">+22% vs 2024</span>
                </div>
                <div className="w-full bg-primary-200 rounded-full h-3">
                  <div className="bg-secondary-500 h-3 rounded-full" style={{ width: '88%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-text-secondary mt-1">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Social Impact */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-inter font-semibold text-text-primary">Impact Social</span>
                  <span className="text-sm text-success-600 font-semibold">Excellent</span>
                </div>
                <div className="w-full bg-primary-200 rounded-full h-3">
                  <div className="bg-accent-500 h-3 rounded-full" style={{ width: '92%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-text-secondary mt-1">
                  <span>Faible</span>
                  <span>Élevé</span>
                </div>
              </div>

              {/* Compliance Score */}
              <div className="bg-white rounded-lg p-4 border border-primary-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-inter font-semibold text-primary">Score de Conformité</h5>
                    <p className="text-sm text-text-secondary">Réglementation européenne</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-inter font-bold text-success-600">94%</div>
                    <div className="text-xs text-success-600">Conforme</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              Transformations RSE Réussies
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Découvrez comment nos clients ont transformé leur impact social et environnemental
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Case Study 1 */}
            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="relative mb-6 overflow-hidden rounded-lg">
                <img src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&h=300&auto=format&fit=crop&ixlib=rb-4.0.3" alt="Transformation RSE Manufacturing" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                <div className="absolute top-4 left-4 bg-success-500 text-white px-3 py-1 rounded-full text-sm font-inter font-semibold">
                  Industrie
                </div>
              </div>
              
              <h3 className="text-xl font-inter font-bold text-primary mb-3">
                Réduction de 40% des Émissions CO2
              </h3>
              <p className="text-text-secondary mb-4">
                Accompagnement d'un groupe industriel français dans sa transition vers la neutralité carbone 
                avec mise en place d'un système de management environnemental ISO 14001.
              </p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-inter font-bold text-success-600">-40%</div>
                  <div className="text-xs text-text-secondary">Émissions CO2</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-inter font-bold text-secondary-600">€2.3M</div>
                  <div className="text-xs text-text-secondary">Économies</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-inter font-bold text-accent-600">18</div>
                  <div className="text-xs text-text-secondary">Mois</div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <img src="https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&dpr=2" alt="Client" className="w-8 h-8 rounded-full object-cover mr-3" loading="lazy" />
                  <div>
                    <div className="text-sm font-inter font-semibold text-primary">Sophie Moreau</div>
                    <div className="text-xs text-text-secondary">Directrice RSE</div>
                  </div>
                </div>
                <button className="text-primary hover:text-secondary transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="relative mb-6 overflow-hidden rounded-lg">
                <img src="https://cdn.pixabay.com/photo/2016/11/23/14/37/building-1853330_1280.jpg" alt="Transformation RSE Services" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                <div className="absolute top-4 left-4 bg-secondary-500 text-white px-3 py-1 rounded-full text-sm font-inter font-semibold">
                  Services
                </div>
              </div>
              
              <h3 className="text-xl font-inter font-bold text-primary mb-3">
                Certification B-Corp & CSRD
              </h3>
              <p className="text-text-secondary mb-4">
                Accompagnement d'une ESN dans l'obtention de la certification B-Corp et mise en conformité 
                avec la directive CSRD pour le reporting de durabilité.
              </p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-inter font-bold text-success-600">B-Corp</div>
                  <div className="text-xs text-text-secondary">Certification</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-inter font-bold text-secondary-600">100%</div>
                  <div className="text-xs text-text-secondary">Conformité</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-inter font-bold text-accent-600">12</div>
                  <div className="text-xs text-text-secondary">Mois</div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=40&h=40&auto=format&fit=crop&ixlib=rb-4.0.3" alt="Client" className="w-8 h-8 rounded-full object-cover mr-3" loading="lazy" />
                  <div>
                    <div className="text-sm font-inter font-semibold text-primary">Thomas Dubois</div>
                    <div className="text-xs text-text-secondary">CEO</div>
                  </div>
                </div>
                <button className="text-primary hover:text-secondary transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration with IT & Management */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">
              RSE Intégrée : IT + Management + Durabilité
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Notre approche unique combine expertise RSE, solutions IT et optimisation management
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* IT Integration */}
            <div className="text-center group">
              <div className="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary-200 transition-colors duration-300">
                <svg className="w-10 h-10 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-4">Solutions IT Durables</h3>
              <p className="text-text-secondary mb-6">
                Infrastructure green IT, optimisation énergétique des systèmes et digitalisation responsable des processus RSE.
              </p>
              <a href="it_solutions.html" className="text-secondary hover:text-secondary-700 font-inter font-semibold transition-colors duration-300">
                Découvrir nos Solutions IT →
              </a>
            </div>

            {/* Management Integration */}
            <div className="text-center group">
              <div className="w-20 h-20 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent-200 transition-colors duration-300">
                <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-4">Management Responsable</h3>
              <p className="text-text-secondary mb-6">
                Intégration des enjeux RSE dans les processus opérationnels, gouvernance durable et pilotage de la performance globale.
              </p>
              <a href="management_solutions.html" className="text-accent hover:text-accent-700 font-inter font-semibold transition-colors duration-300">
                Découvrir nos Solutions Management →
              </a>
            </div>

            {/* Holistic Approach */}
            <div className="text-center group">
              <div className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-success-200 transition-colors duration-300">
                <svg className="w-10 h-10 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-4">Approche Holistique</h3>
              <p className="text-text-secondary mb-6">
                Vision 360° combinant transformation digitale, efficacité opérationnelle et impact positif pour une croissance durable.
              </p>
              <a href="contact.html" className="text-success-600 hover:text-success-700 font-inter font-semibold transition-colors duration-300">
                Consultation Intégrée →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-success-600 to-primary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-inter font-bold text-white mb-6">
            Transformez Votre Impact RSE
          </h2>
          <p className="text-xl text-success-100 mb-8 max-w-2xl mx-auto">
            Bénéficiez de notre expertise en durabilité, conformité réglementaire et mesure d'impact pour construire un avenir responsable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="contact.html" className="bg-white text-success-700 px-8 py-4 rounded-lg font-inter font-semibold hover:bg-success-50 transition-all duration-300 transform hover:scale-105">
              Consultation RSE Gratuite
            </a>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-white hover:text-success-700 transition-all duration-300">
              Évaluation RSE Interactive
            </button>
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

export default CSRConsulting;