import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Define the TypeScript interface for your data
interface User {
  id: number;
  name: string;
  email: string;
  username: string;
}

const ApiFetcher = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    //Romi: confirm where the users are got from, the goal is to retrieve the list of users from the Java backend
    const fetchUsers = async () => {
      try {
        // Use the 'await' keyword with axios.get()
        const response = await axios.get<User[]>('https://jsonplaceholder.typicode.com/users');
        // Axios automatically parses JSON, so data is directly available in response.data
        setUsers(response.data);
        setIsLoading(false);
      } catch (err) {
        // Axios provides better error handling by throwing errors for 4xx/5xx responses
        setError('Error fetching data');
        setIsLoading(false);
      }
    };

    fetchUsers();
    // Empty dependency array ensures the effect runs only once, on component mount
  }, []);

  if (isLoading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  return (
    <div>
      <h2>User List (with Axios and TypeScript)</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ApiFetcher;
