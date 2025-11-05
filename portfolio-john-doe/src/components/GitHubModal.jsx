import React, { useState, useEffect } from 'react';

const GitHubModal = ({ isOpen, onClose }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    if (isOpen && !userData) {
      setLoading(true);
      fetch('https://api.github.com/users/github-john-doe')
        .then(res => {
          if (!res.ok) throw new Error('Erreur de chargement');
          return res.json();
        })
        .then(data => {
          setUserData(data);
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [isOpen, userData]);
  
  if (!isOpen) return null;
  
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="mb-0">Profil GitHub</h3>
          <button 
            className="btn btn-close" 
            onClick={onClose}
            aria-label="Fermer"
          ></button>
        </div>
        
        {loading && <p>Chargement...</p>}
        
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        
        {userData && !loading && (
          <div>
            <img 
              src={userData.avatar_url} 
              alt={userData.name || userData.login} 
              className="img-fluid rounded mb-3"
              style={{width: '100%'}}
            />
            <h4>{userData.name || userData.login}</h4>
            {userData.bio && <p className="text-muted">{userData.bio}</p>}
            
            <div className="row mt-3 text-center">
              <div className="col-4">
                <strong className="d-block fs-4">{userData.public_repos}</strong>
                <p className="text-muted small mb-0">Repos</p>
              </div>
              <div className="col-4">
                <strong className="d-block fs-4">{userData.followers}</strong>
                <p className="text-muted small mb-0">Followers</p>
              </div>
              <div className="col-4">
                <strong className="d-block fs-4">{userData.following}</strong>
                <p className="text-muted small mb-0">Following</p>
              </div>
            </div>
            
            <a 
              href={userData.html_url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary w-100 mt-4"
            >
              Voir le profil complet
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default GitHubModal;