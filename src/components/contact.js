import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import "../css/main.css";

const LeonizContact = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    budget: '',
    timeline: '',
    message: '',
    gdprConsent: false,
    marketingConsent: false
  });
  const [selectedSlot, setSelectedSlot] = useState(null);

  const timeSlots = [
    { date: 'Mardi 01/10/2025', time: '14h00 - 15h00' },
    { date: 'Mercredi 02/10/2025', time: '10h30 - 11h30' },
    { date: 'Vendredi 04/10/2025', time: '16h00 - 17h00' }
  ];

  const consultationTypes = [
    { type: 'Consultation Découverte', duration: '30 min', price: 'Gratuit' },
    { type: 'Audit Technique', duration: '60 min', price: '150€' },
    { type: 'Stratégie Intégrée', duration: '90 min', price: '250€' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (name === 'inquiry-type') {
      setInquiryType(value);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const requiredFields = ['firstName', 'lastName', 'email', 'company', 'message', 'gdprConsent'];
    const isValid = requiredFields.every(field => formData[field] && (field !== 'gdprConsent' || formData.gdprConsent));
    
    if (isValid) {
      alert('Merci pour votre demande ! Nous vous contacterons dans les plus brefs délais.');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        position: '',
        budget: '',
        timeline: '',
        message: '',
        gdprConsent: false,
        marketingConsent: false
      });
      setInquiryType('');
    } else {
      alert('Veuillez remplir tous les champs obligatoires.');
    }
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    setTimeout(() => {
      alert('Créneau sélectionné ! Vous recevrez un email de confirmation.');
    }, 500);
  };

  const handlePhoneInput = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.startsWith('33')) {
      value = '+' + value;
    } else if (value.startsWith('0')) {
      value = '+33' + value.substring(1);
    }
    e.target.value = value;
  };

  const handleEmailBlur = (e) => {
    const email = e.target.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      e.target.className += ' border-error-500';
    } else {
      e.target.className = e.target.className.replace(' border-error-500', '');
    }
  };

  return (
    <div className="bg-background font-source-sans">
      {/* Navigation Header */}
      <header className="bg-white shadow-soft sticky top-0 z-50">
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
                <Link to="/" className="text-text-secondary hover:text-primary px-3 py-2 rounded-md text-sm transition-smooth hover:bg-primary-50">Accueil</Link>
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
                      <Link to="/csr-consulting" className="block px-4 py-2 text-sm text-text-secondary hover:bg-primary-50 hover:text-primary">Conseil RSE</Link>
                    </div>
                  </div>
                </div>
                <Link to="/contact" className="btn-primary">Contact</Link>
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
              <Link to="/it-solutions" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Solutions IT</Link>
              <Link to="/management-solutions" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Solutions Management</Link>
              <Link to="/csr-consulting" className="text-text-secondary hover:text-primary block px-3 py-2 rounded-md text-base transition-smooth">Conseil RSE</Link>
              <Link to="/contact" className="text-primary font-semibold block px-3 py-2 rounded-md text-base">Contact</Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 py-20 overflow-hidden">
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-inter font-bold text-white mb-6">Contactez-Nous</h1>
          <p className="text-xl md:text-2xl text-primary-200 max-w-3xl mx-auto mb-8">
            Transformons ensemble votre entreprise avec nos solutions intégrées IT, Management et RSE
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#consultation" className="bg-secondary-500 text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-secondary-600 transition-all duration-300 transform hover:scale-105">
              Réserver une Consultation
            </a>
            <a href="#contact-form" className="border-2 border-white text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-white hover:text-primary transition-all duration-300">
              Demande d'Information
            </a>
          </div>
        </div>
      </section>

      {/* Contact Methods Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">Plusieurs Façons de Nous Contacter</h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">Choisissez le moyen de contact qui vous convient le mieux</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Phone Contact */}
            <div className="card text-center group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary-600 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-2">Téléphone</h3>
              <p className="text-text-secondary mb-4">Appelez-nous directement pour une réponse immédiate</p>
              <a href="tel:+33142857396" className="text-secondary-600 font-semibold hover:text-secondary-700 transition-colors duration-300">
                +33 1 42 85 73 96
              </a>
              <p className="text-sm text-text-secondary mt-2">Lun-Ven: 9h00-18h00</p>
            </div>

            {/* Email Contact */}
            <div className="card text-center group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-600 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-2">Email</h3>
              <p className="text-text-secondary mb-4">Envoyez-nous un message détaillé</p>
              <a href="mailto:contact@leoniz.fr" className="text-accent-600 font-semibold hover:text-accent-700 transition-colors duration-300">
                contact@leoniz.fr
              </a>
              <p className="text-sm text-text-secondary mt-2">Réponse sous 24h</p>
            </div>

            {/* Office Visit */}
            <div className="card text-center group hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-success-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-success-600 transition-colors duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-inter font-bold text-primary mb-2">Bureau</h3>
              <p className="text-text-secondary mb-4">Rencontrez-nous dans nos locaux</p>
              <address className="text-text-secondary not-italic">
                15 Avenue des Champs-Élysées<br />
                75008 Paris, France
              </address>
              <p className="text-sm text-text-secondary mt-2">Sur rendez-vous</p>
            </div>
          </div>

          {/* Interactive Map */}
          <div className="card">
            <h3 className="text-2xl font-inter font-bold text-primary mb-6 text-center">Notre Localisation</h3>
            <div className="relative h-96 bg-primary-100 rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2944&auto=format&fit=crop&ixlib=rb-4.0.3" 
                alt="Carte de Paris - Champs-Élysées" 
                className="w-full h-full object-cover" 
                loading="lazy"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
                  e.target.onError = null;
                }}
              />
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                <div className="bg-white p-4 rounded-lg shadow-lg text-center">
                  <div className="w-8 h-8 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-primary">Leoniz Corporate Hub</p>
                  <p className="text-xs text-text-secondary">15 Avenue des Champs-Élysées</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Consultation Booking */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div id="contact-form" className="card">
              <h3 className="text-2xl font-inter font-bold text-primary mb-6">Demande d'Information</h3>
              <form className="space-y-6" onSubmit={handleFormSubmit}>
                {/* Inquiry Type */}
                <div>
                  <label htmlFor="inquiry-type" className="block text-sm font-semibold text-primary mb-2">Type de Demande *</label>
                  <select 
                    id="inquiry-type" 
                    name="inquiry-type" 
                    value={inquiryType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-300" 
                    required
                  >
                    <option value="">Sélectionnez votre demande</option>
                    <option value="it-solutions">Solutions IT</option>
                    <option value="management-solutions">Solutions Management</option>
                    <option value="csr-consulting">Conseil RSE</option>
                    <option value="integrated-services">Services Intégrés</option>
                    <option value="partnership">Opportunité de Partenariat</option>
                    <option value="other">Autre</option>
                  </select>
                </div>

                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="first-name" className="block text-sm font-semibold text-primary mb-2">Prénom *</label>
                    <input 
                      type="text" 
                      id="first-name" 
                      name="firstName" 
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-300" 
                      required 
                    />
                  </div>
                  <div>
                    <label htmlFor="last-name" className="block text-sm font-semibold text-primary mb-2">Nom *</label>
                    <input 
                      type="text" 
                      id="last-name" 
                      name="lastName" 
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-300" 
                      required 
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-primary mb-2">Email *</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      onBlur={handleEmailBlur}
                      className="w-full px-4 py-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-300" 
                      required 
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-primary mb-2">Téléphone</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      value={formData.phone}
                      onChange={handleInputChange}
                      onInput={handlePhoneInput}
                      className="w-full px-4 py-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-300" 
                    />
                  </div>
                </div>

                {/* Company Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-primary mb-2">Entreprise *</label>
                    <input 
                      type="text" 
                      id="company" 
                      name="company" 
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-300" 
                      required 
                    />
                  </div>
                  <div>
                    <label htmlFor="position" className="block text-sm font-semibold text-primary mb-2">Poste</label>
                    <input 
                      type="text" 
                      id="position" 
                      name="position" 
                      value={formData.position}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-300" 
                    />
                  </div>
                </div>

                {/* Conditional Fields */}
                <div className={inquiryType && ['it-solutions', 'management-solutions', 'csr-consulting', 'integrated-services'].includes(inquiryType) ? '' : 'hidden'}>
                  {/* Budget Range */}
                  <div>
                    <label htmlFor="budget" className="block text-sm font-semibold text-primary mb-2">Budget Estimé</label>
                    <select 
                      id="budget" 
                      name="budget" 
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-300"
                    >
                      <option value="">Sélectionnez une fourchette</option>
                      <option value="10k-25k">10 000€ - 25 000€</option>
                      <option value="25k-50k">25 000€ - 50 000€</option>
                      <option value="50k-100k">50 000€ - 100 000€</option>
                      <option value="100k+">Plus de 100 000€</option>
                    </select>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label htmlFor="timeline" className="block text-sm font-semibold text-primary mb-2">Délai Souhaité</label>
                    <select 
                      id="timeline" 
                      name="timeline" 
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-300"
                    >
                      <option value="">Sélectionnez un délai</option>
                      <option value="urgent">Urgent (moins de 1 mois)</option>
                      <option value="1-3months">1-3 mois</option>
                      <option value="3-6months">3-6 mois</option>
                      <option value="6months+">Plus de 6 mois</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-primary mb-2">Message *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="5" 
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-colors duration-300" 
                    placeholder="Décrivez votre projet ou vos besoins..." 
                    required
                  ></textarea>
                </div>

                {/* GDPR Compliance */}
                <div className="flex items-start">
                  <input 
                    type="checkbox" 
                    id="gdpr-consent" 
                    name="gdprConsent" 
                    checked={formData.gdprConsent}
                    onChange={handleInputChange}
                    className="mt-1 h-4 w-4 text-secondary-600 focus:ring-secondary-500 border-primary-300 rounded" 
                    required 
                  />
                  <label htmlFor="gdpr-consent" className="ml-2 text-sm text-text-secondary">
                    J'accepte que mes données personnelles soient traitées conformément à la{' '}
                    <a href="javascript:void(0)" className="text-secondary-600 hover:text-secondary-700 underline">politique de confidentialité</a>{' '}
                    et au RGPD. *
                  </label>
                </div>

                <div className="flex items-start">
                  <input 
                    type="checkbox" 
                    id="marketing-consent" 
                    name="marketingConsent" 
                    checked={formData.marketingConsent}
                    onChange={handleInputChange}
                    className="mt-1 h-4 w-4 text-secondary-600 focus:ring-secondary-500 border-primary-300 rounded" 
                  />
                  <label htmlFor="marketing-consent" className="ml-2 text-sm text-text-secondary">
                    J'accepte de recevoir des communications marketing de Leoniz Corporate Hub.
                  </label>
                </div>

                {/* Submit Button */}
                <button type="submit" className="w-full btn-primary">
                  Envoyer la Demande
                </button>
              </form>
            </div>

            {/* Consultation Booking */}
            <div id="consultation" className="card">
              <h3 className="text-2xl font-inter font-bold text-primary mb-6">Réserver une Consultation</h3>
              <p className="text-text-secondary mb-6">
                Planifiez un entretien personnalisé avec nos experts pour discuter de vos besoins spécifiques.
              </p>

              {/* Calendar Widget Placeholder */}
              <div className="bg-primary-50 border-2 border-dashed border-primary-300 rounded-lg p-8 text-center mb-6">
                <svg className="w-16 h-16 text-primary-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                <h4 className="text-lg font-inter font-semibold text-primary mb-2">Calendrier de Réservation</h4>
                <p className="text-text-secondary mb-4">Sélectionnez un créneau disponible pour votre consultation</p>
                <button className="btn-secondary">Ouvrir le Calendrier</button>
              </div>

              {/* Available Time Slots */}
              <div className="space-y-4">
                <h4 className="text-lg font-inter font-semibold text-primary">Créneaux Disponibles Cette Semaine</h4>
                <div className="grid gap-3">
                  {timeSlots.map((slot, index) => (
                    <button 
                      key={index}
                      className={`flex items-center justify-between p-4 border border-primary-300 rounded-lg hover:bg-primary-50 transition-colors duration-300 text-left ${selectedSlot === slot ? 'bg-secondary-50 border-secondary-500' : ''}`}
                      onClick={() => handleSlotSelect(slot)}
                    >
                      <div>
                        <p className="font-semibold text-primary">{slot.date}</p>
                        <p className="text-sm text-text-secondary">{slot.time}</p>
                      </div>
                      <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Consultation Types */}
              <div className="mt-8 space-y-4">
                <h4 className="text-lg font-inter font-semibold text-primary">Types de Consultation</h4>
                <div className="space-y-3">
                  {consultationTypes.map((type, index) => (
                    <div key={index} className="flex items-center p-3 border border-primary-200 rounded-lg">
                      <div className={`w-3 h-3 rounded-full mr-3 ${index === 0 ? 'bg-secondary-500' : index === 1 ? 'bg-accent-500' : 'bg-success-500'}`}></div>
                      <div>
                        <p className="font-semibold text-primary">{type.type}</p>
                        <p className="text-sm text-text-secondary">{type.duration} - {type.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Center Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-inter font-bold text-primary mb-4">Centre de Confiance</h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">Nos certifications, conformité et standards de sécurité</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* GDPR Compliance */}
            <div className="text-center">
              <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <h3 className="text-lg font-inter font-semibold text-primary mb-2">RGPD</h3>
              <p className="text-sm text-text-secondary">Conformité complète au Règlement Général sur la Protection des Données</p>
            </div>

            {/* ISO Certification */}
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                </svg>
              </div>
              <h3 className="text-lg font-inter font-semibold text-primary mb-2">ISO 27001</h3>
              <p className="text-sm text-text-secondary">Certification sécurité de l'information et gestion des risques</p>
            </div>

            {/* French Business */}
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                </svg>
              </div>
              <h3 className="text-lg font-inter font-semibold text-primary mb-2">Entreprise Française</h3>
              <p className="text-sm text-text-secondary">Société immatriculée en France, respect du droit français</p>
            </div>

            {/* Security Standards */}
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
              </div>
              <h3 className="text-lg font-inter font-semibold text-primary mb-2">Sécurité SSL</h3>
              <p className="text-sm text-text-secondary">Chiffrement des données et communications sécurisées</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-inter font-bold text-white mb-6">Opportunités de Partenariat</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Collaborons pour offrir des solutions intégrées exceptionnelles à nos clients respectifs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:partnerships@leoniz.fr" className="bg-white text-primary px-8 py-4 rounded-lg font-inter font-semibold hover:bg-primary-50 transition-all duration-300 transform hover:scale-105">
              Proposer un Partenariat
            </a>
            <a href="javascript:void(0)" className="border-2 border-white text-white px-8 py-4 rounded-lg font-inter font-semibold hover:bg-white hover:text-primary transition-all duration-300">
              Programme Partenaires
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
                <li><Link to="/it-solutions" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Solutions IT</Link></li>
                <Link to="/management-solutions" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Solutions Management</Link>
                <li><Link to="/csr-consulting" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Conseil RSE</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-lg font-inter font-semibold mb-4">Entreprise</h3>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">À Propos</Link></li>
                <li><Link to="/contact" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Contact</Link></li>
                <li><a href="javascript:void(0)" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Carrières</a></li>
                <li><a href="javascript:void(0)" className="text-primary-300 hover:text-secondary-400 transition-colors duration-300">Actualités</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-primary-400 text-sm">© 2025 Leoniz Corporate Hub. Tous droits réservés.</p>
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

export default LeonizContact;