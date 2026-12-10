import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import axios from 'axios';
import { handleError, handleSuccess } from '../utils';

function Signup() {
  const [signupInfo, setSignupInfo] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignupInfo({
      ...signupInfo,
      [name]: value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    const { name, email, password } = signupInfo;

    if (!name || !email || !password) {
      return handleError('All fields are required');
    }

    try {
      setLoading(true);

      await axios.post('http://127.0.0.1:8080/auth/signup', signupInfo, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      handleSuccess('Signup successful');
      navigate('/login');
    } catch (err) {
      handleError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='container'>
      <h1>Signup</h1>
      <form onSubmit={handleSignup}>
        <div>
          <label>Name</label>
          <input
            onChange={handleChange}
            type='text'
            name='name'
            value={signupInfo.name}
            placeholder='Enter your name...'
          />
        </div>

        <div>
          <label>Email</label>
          <input
            onChange={handleChange}
            type='email'
            name='email'
            value={signupInfo.email}
            placeholder='Enter your email...'
          />
        </div>

        <div>
          <label>Password</label>
          <input
            onChange={handleChange}
            type='password'
            name='password'
            value={signupInfo.password}
            placeholder='Enter your password...'
          />
        </div>

        <button type='submit'>{loading ? 'Signing up...' : 'Signup'}</button>

        <span>
          Already have an account?
          <Link to='/login'> Login</Link>
        </span>
      </form>
      <ToastContainer />
    </div>
  );
}

export default Signup;
