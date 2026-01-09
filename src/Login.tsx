import React, { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

// Define the types for the form data
interface FormData {
  email: string;
  password: string;
}

const Login: React.FC = () => {

  const navigate = useNavigate();

  // State to manage form data
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
  });
  // State to manage potential errors (e.g., from an API call)
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); // Prevent default browser form submission
    setError(null); // Clear previous errors

    // In a real application, you would make an API call here.
    // Example:
    /*
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }

      // Handle successful login (e.g., store token, redirect)
      console.log('Login successful!');
    } catch (err) {
      setError(err.message);
    }
    */

    // Placeholder for demonstration
    console.log('Form Submitted:', formData);
    //alert(`Logging in with: ${formData.email}`);

    navigate('/users');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="uemail"
            //value={formData.email}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', margin: '5px 0' }}
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', margin: '5px 0' }}
          />
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" style={{ width: '100%', padding: '10px', marginTop: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Log In
        </button>
      </form>
    </div>
  );
};

export default Login;
