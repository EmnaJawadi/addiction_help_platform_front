import React from 'react';

const Activities = () => {
  const activities = [
    { id: 1, name: 'Hiking', date: '2023-10-15', location: 'Mountain Trail' },
    { id: 2, name: 'Camping', date: '2023-11-05', location: 'Forest Camp' },
    { id: 3, name: 'Yoga Session', date: '2023-10-20', location: 'Community Hall' },
  ];

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Upcoming Activities</h2>
      <div className="row">
        {activities.map((activity) => (
          <div key={activity.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{activity.name}</h5>
                <p className="card-text">
                  <strong>Date:</strong> {activity.date}
                  <br />
                  <strong>Location:</strong> {activity.location}
                </p>
                <button className="btn btn-success">Join</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Activities;
