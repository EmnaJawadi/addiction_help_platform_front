import React from 'react';

const HeroSection = () => {
  return (
    <div className="container my-5">
      {/* Badge Section */}
      <div className="row mb-4 align-items-center">
        <div className="col-auto">
          <span className="badge bg-primary fs-6">NEW</span>
        </div>
        <div className="col">
          <h2 className="display-6 text-muted">Transform Your Recovery Journey</h2>
        </div>
      </div>

    
      <div className="row text-center mb-5">
        <div className="col-md-8 mx-auto">
          <h1 className="display-4 fw-bold mb-3">Welcome Back!</h1>
          <p className="lead text-muted mb-4">
            Your personalized path to recovery and wellness starts here
          </p>
        </div>
      </div>

      
      <div className="row g-4 mb-5">
        {[
          {
            title: '🏋️ Coaching',
            text: 'Personalized fitness plans and daily motivation from certified health coaches',
          },
          {
            title: '📅 Program',
            text: 'Structured recovery programs with progress tracking and milestone rewards',
          },
          {
            title: '🧭 Guidance',
            text: '24/7 access to professional support and peer community resources',
          },
        ].map((service, index) => (
          <div className="col-md-4" key={index}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h3 className="card-title mb-3">{service.title}</h3>
                <p className="card-text">{service.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      
      <div className="row">
        <div className="col text-center">
          <button className="btn btn-primary btn-lg px-5">
            Start Your Journey Today →
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
