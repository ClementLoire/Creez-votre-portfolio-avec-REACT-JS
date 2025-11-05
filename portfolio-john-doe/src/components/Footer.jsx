import { Link } from 'react-router-dom';
import { Github, Linkedin, MapPin, Phone } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/services', label: 'Services' },
    { path: '/realisations', label: 'Réalisations' },
    { path: '/contact', label: 'Contact' },
    { path: '/mentions-legales', label: 'Mentions légales' }
  ];
  
  const recentProjects = [
    { name: 'Fresh Food', path: '/realisations' },
    { name: 'Restaurant Akira', path: '/realisations' },
    { name: 'Espace bien-être', path: '/realisations' }
  ];
  
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold mb-3">John Doe</h5>
            <p className="mb-2">
              <MapPin size={16} className="me-2" />
              40 Rue Laure Diebold<br />
              <span className="ms-4">69009 Lyon, France</span>
            </p>
            <p className="mb-3">
              <Phone size={16} className="me-2" />
              06 20 30 40 50
            </p>
            
            <div className="d-flex gap-3 mt-3">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer nofollow"
                className="social-icon"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer nofollow"
                className="social-icon"
                aria-label="Twitter"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer nofollow"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>
          
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold mb-3">Liens utiles</h5>
            <div className="d-flex flex-column">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="footer-link mb-2"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold mb-3">Mes dernières réalisations</h5>
            <div className="d-flex flex-column">
              {recentProjects.map((project) => (
                <Link
                  key={project.name}
                  to={project.path}
                  className="footer-link mb-2"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  {project.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        <div className="text-center mt-4 pt-3 border-top border-secondary">
          <p className="mb-0">© {currentYear} John Doe. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;