import { servicesData } from '../data/services';

const Services = () => {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">MON OFFRE DE SERVICES</h1>
      <p className="text-center text-muted mb-5">
        Voici les prestations sur lesquelles je peux intervenir.
      </p>
      
      <div className="row">
        {servicesData.map((service, index) => (
          <div key={index} className="col-md-4 mb-4">
            <div className="card h-100 text-center p-4 border-0 shadow-sm card-hover">
              <div className="card-body">
                <div className="fs-1 mb-3">{service.icon}</div>
                <h5 className="card-title fw-bold mb-3">{service.title}</h5>
                <p className="card-text">{service.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;