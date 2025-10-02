import React from 'react';

const Therapists = () => {
  const therapists = [
    { id: 1, name: 'Dr. John Doe', specialty: 'Psychotherapy' },
    { id: 2, name: 'Dr. Jane Smith', specialty: 'Cognitive Behavioral Therapy' },
    { id: 3, name: 'Dr. Emily Brown', specialty: 'Addiction Counseling' },
  ];

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Our Therapists</h2>
      <div className="row">
        {therapists.map((therapist) => (
          <div key={therapist.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h5 className="card-title">{therapist.name}</h5>
                <p className="card-text text-muted">{therapist.specialty}</p>
                <button className="btn btn-primary">Contact</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Therapists;
