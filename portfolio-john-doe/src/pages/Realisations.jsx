import { projectsData } from '../data/projects';

const Realisations = () => {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">PORTFOLIO</h1>
      <p className="text-center text-muted mb-5">
        Voici quelques-unes de mes réalisations.
      </p>
      
      <div className="row">
        {projectsData.map((project, index) => (
          <div key={index} className="col-md-4 mb-4">
            <div className="card h-100 border-0 shadow-sm card-hover">
              <img 
                src={project.image} 
                className="card-img-top" 
                alt={project.title}
                style={{height: '200px', objectFit: 'cover'}}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{project.title}</h5>
                <p className="card-text flex-grow-1">{project.description}</p>
                <p className="text-muted small">{project.tech}</p>
                <button className="btn btn-primary btn-hover w-100 mt-2">
                  Voir
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Realisations;