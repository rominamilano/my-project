// src/pages/Home.tsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Go to the login page.</p>
      {/* Link acts like an anchor tag but uses client-side routing */}
      <Link to="/login">Go to Login</Link>
    </div>
    
  );
};

export default Home;
