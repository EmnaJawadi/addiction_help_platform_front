import React from 'react';
import { Link } from 'react-router-dom';


const Home = () => {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-8 mx-auto text-center">
          <h1 className="display-4">Welcome to Addiction Help</h1>
          <p className="lead">
            Get support from professional therapists, sports coaches, and join
            activities like hiking and camping to improve your lifestyle.
          </p>
          <div className="mt-4">
            <Link to="/therapists" className="btn btn-primary btn-lg me-3">
              Find Therapists
            </Link>
            <Link to="/activities" className="btn btn-success btn-lg">
              Explore Activities
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
