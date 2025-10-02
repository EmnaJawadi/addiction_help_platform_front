import React from 'react';
import { useSelector } from 'react-redux';
import '../styles/components/Profile.css'

const Profile = () => {
  const user = useSelector((state) => state.user);

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Your Profile</h1>
      {user ? (
        <>
          <p><strong>Progress Score:</strong> {user.progressScore ?? 'N/A'}</p>
          <p>
            <strong>Awards:</strong> {user.awards?.length > 0 ? user.awards.join(', ') : 'No awards yet'}
          </p>
        </>
      ) : (
        <p className="text-muted">No user data available.</p>
      )}
    </div>
  );
};

export default Profile;
