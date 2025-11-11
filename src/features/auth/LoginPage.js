import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './LoginPage.css';
import { Navigate } from 'react-router-dom';
import { LOGIN_REQUEST } from '../../store/actionTypes';

const LoginPage = () => {
  const dispatch = useDispatch();
  const error = useSelector((s) => s.auth.error);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    dispatch({ type: LOGIN_REQUEST, payload: { username, password } });
  }

  const token = typeof window !== 'undefined' ? sessionStorage.getItem('token') : null;
  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={onSubmit}>
        <h2>Login</h2>
        <div className="form-row">
          <label htmlFor="username">Username</label>
          <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter Your Username" />
        </div>
        <div className="form-row">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter Your Password" />
        </div>
        {error ? <div className="error-text">{error}</div> : null}
        <button type="submit" className="btn-primary">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;


