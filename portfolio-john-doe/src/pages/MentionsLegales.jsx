import React, { useState } from 'react';

const MentionsLegales = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);
  
  const toggleAccordion = (id) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };
  
  const sections = [
    {
      id: 'editeur',
      title: 'Éditeur du site',
      content: (
        <div>
          <p><strong>John Doe</strong></p>
          <p>
            40 Rue Laure Diebold<br />
            69009 Lyon, France
          </p>
          <p>
            Téléphone : 06 20 30 40 50<br />
            Email : john.doe@gmail.com
          </p>
        </div>
      )
    },
    {
      id: 'hebergeur',
      title: 'Hébergeur',
      content: (
        <div>
          <p><strong>Nom de l'hébergeur</strong></p>
          <p>
            [Nom de la société d'hébergement]<br />
            [Adresse complète]<br />
            [Code postal et ville]
          </p>
          <p>
            Téléphone : [Numéro de téléphone]<br />
            Site web : [URL du site]
          </p>
        </div>
      )
    },
    {
      id: 'credits',
      title: 'Crédits',
      content: (
        <div>
          <p><strong>Crédits et mentions :</strong></p>
          <p>Site développé par John Doe, étudiant au CEF.</p>
          <p>
            Les images libres de droit sont issues du site{' '}
            <a 
              href="https://pixabay.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary"
            >
              Pixabay
            </a>.
          </p>
          <p>
            Le favicon est issu du site{' '}
            <a 
              href="https://www.flaticon.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary"
            >
              Flaticon
            </a>.
          </p>
        </div>
      )
    }
  ];
  
  return (
    <div className="container my-5">
      <h1 className="text-center mb-5">MENTIONS LÉGALES</h1>
      
      <div className="accordion" id="mentionsAccordion">
        {sections.map((section) => (
          <div key={section.id} className="accordion-item border mb-2">
            <h2 className="accordion-header">
              <button
                className={`accordion-button ${activeAccordion === section.id ? '' : 'collapsed'}`}
                type="button"
                onClick={() => toggleAccordion(section.id)}
                aria-expanded={activeAccordion === section.id}
                aria-controls={`collapse-${section.id}`}
              >
                {section.title}
              </button>
            </h2>
            <div
              id={`collapse-${section.id}`}
              className={`accordion-collapse collapse ${activeAccordion === section.id ? 'show' : ''}`}
            >
              <div className="accordion-body">
                {section.content}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MentionsLegales;