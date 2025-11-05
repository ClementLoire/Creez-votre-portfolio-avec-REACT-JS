import React, { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Effacer l'erreur quand l'utilisateur commence à taper
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nom.trim()) {
      newErrors.nom = 'Le nom est obligatoire';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "L'email est obligatoire";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "L'email n'est pas valide";
    }
    
    if (!formData.telephone.trim()) {
      newErrors.telephone = 'Le téléphone est obligatoire';
    } else if (!/^[0-9\s\-\+\(\)]+$/.test(formData.telephone)) {
      newErrors.telephone = "Le numéro n'est pas valide";
    }
    
    if (!formData.sujet.trim()) {
      newErrors.sujet = 'Le sujet est obligatoire';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Le message est obligatoire';
    }
    
    return newErrors;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      // Formulaire valide
      alert('Formulaire soumis avec succès ! Merci pour votre message.');
      // Réinitialiser le formulaire
      setFormData({
        nom: '',
        email: '',
        telephone: '',
        sujet: '',
        message: ''
      });
    } else {
      setErrors(newErrors);
    }
  };
  
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">ME CONTACTER</h1>
      <p className="text-center text-muted mb-5">
        Pour me contacter en vue d'un entretien ou d'une future collaboration, 
        merci de remplir le formulaire de contact.
      </p>
      
      <div className="row">
        {/* Formulaire */}
        <div className="col-md-6 mb-4">
          <h3 className="mb-4">Formulaire de contact</h3>
          
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <input
                type="text"
                className={`form-control ${errors.nom ? 'is-invalid' : ''}`}
                name="nom"
                placeholder="Votre nom *"
                value={formData.nom}
                onChange={handleChange}
              />
              {errors.nom && (
                <div className="invalid-feedback">{errors.nom}</div>
              )}
            </div>
            
            <div className="mb-3">
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                name="email"
                placeholder="Votre adresse email *"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>
            
            <div className="mb-3">
              <input
                type="tel"
                className={`form-control ${errors.telephone ? 'is-invalid' : ''}`}
                name="telephone"
                placeholder="Votre numéro de téléphone *"
                value={formData.telephone}
                onChange={handleChange}
              />
              {errors.telephone && (
                <div className="invalid-feedback">{errors.telephone}</div>
              )}
            </div>
            
            <div className="mb-3">
              <input
                type="text"
                className={`form-control ${errors.sujet ? 'is-invalid' : ''}`}
                name="sujet"
                placeholder="Sujet *"
                value={formData.sujet}
                onChange={handleChange}
              />
              {errors.sujet && (
                <div className="invalid-feedback">{errors.sujet}</div>
              )}
            </div>
            
            <div className="mb-3">
              <textarea
                className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                name="message"
                rows="5"
                placeholder="Votre message *"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              {errors.message && (
                <div className="invalid-feedback">{errors.message}</div>
              )}
            </div>
            
            <button type="submit" className="btn btn-primary btn-hover">
              Envoyer
            </button>
          </form>
        </div>
        
        {/* Coordonnées */}
        <div className="col-md-6 mb-4">
          <h3 className="mb-4">Mes coordonnées</h3>
          
          <div className="mb-3">
            <div className="d-flex align-items-start">
              <MapPin className="me-2 mt-1 flex-shrink-0" size={20} />
              <div>
                <strong>Adresse :</strong><br />
                40 Rue Laure Diebold<br />
                69009 Lyon, France
              </div>
            </div>
          </div>
          
          <div className="mb-3">
            <div className="d-flex align-items-center">
              <Phone className="me-2 flex-shrink-0" size={20} />
              <div>
                <strong>Téléphone :</strong><br />
                06 20 30 40 50
              </div>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="d-flex align-items-center">
              <Mail className="me-2 flex-shrink-0" size={20} />
              <div>
                <strong>Email :</strong><br />
                john.doe@gmail.com
              </div>
            </div>
          </div>
          
          {/* Google Maps */}
          <div className="ratio ratio-16x9 border rounded shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.626968061609!2d4.796403976584958!3d45.778545071075394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eb65edac5b3f%3A0xe01c47049cb2e2b9!2s40%20Rue%20Laure%20Diebold%2C%2069009%20Lyon!5e0!3m2!1sfr!2sfr!4v1234567890"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation John Doe"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;