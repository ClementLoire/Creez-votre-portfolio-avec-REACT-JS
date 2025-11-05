import React, { useState } from 'react';
import GitHubModal from '../components/GitHubModal';

const Accueil = () => {
  const [showModal, setShowModal] = useState(false);
  
  const skills = [
    { name: 'HTML5', level: 90, color: 'danger' },
    { name: 'CSS3', level: 80, color: 'info' },
    { name: 'JavaScript', level: 70, color: 'warning' },
    { name: 'PHP', level: 60, color: 'success' },
    { name: 'React', level: 50, color: 'primary' }
  ];
  
  return (
    <div>
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="display-3 fw-bold mb-3">Bonjour, je suis John Doe</h1>
        <h2 className="h4 mb-4">Développeur web full stack</h2>
        <button 
          className="btn btn-primary btn-lg btn-hover" 
          onClick={() => setShowModal(true)}
        >
          En savoir plus
        </button>
      </div>
      
      {/* Section À propos */}
      <div className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4">
            <h2 className="mb-4">À propos</h2>
            <p>
              Passionné par l'informatique et les nouvelles technologies, j'ai suivi une formation 
              de <strong>développeur web full stack</strong> au CEF. Au cours de cette formation, 
              j'ai pu acquérir des bases solides pour travailler dans le domaine du développement web.
            </p>
            <p>
              Basé à Lyon, je suis en recherche d'une alternance au sein d'une agence digitale 
              pour consolider ma formation de <strong>développeur web full stack</strong>.
            </p>
            <p>
              J'accorde une attention particulière à la qualité du code que j'écris et je 
              respecte les bonnes pratiques du web.
            </p>
          </div>
          
          <div className="col-md-6 mb-4">
            <img 
              src="/images/john-doe-about.jpg" 
              alt="John Doe" 
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
        
        {/* Section Compétences */}
        <div className="row mt-5">
          <div className="col-12">
            <h3 className="mb-4">Mes compétences</h3>
            
            {skills.map((skill) => (
              <div key={skill.name} className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>{skill.name} {skill.level}%</span>
                </div>
                <div className="progress">
                  <div 
                    className={`progress-bar bg-${skill.color}`} 
                    role="progressbar"
                    style={{width: `${skill.level}%`}}
                    aria-valuenow={skill.level}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Modal GitHub */}
      <GitHubModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default Accueil;