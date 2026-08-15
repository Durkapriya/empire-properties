import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-[#2A1550] to-charcoal px-4">
      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-sm border-t-4 border-secondary">
        <img src="/logo.png" alt="Empire Properties" className="h-24 mx-auto mb-4 drop-shadow" />
        <h1 className="text-2xl font-bold text-secondary mb-1 text-center tracking-tight">Empire Properties</h1>
        <p className="text-sm text-gray-500 mb-7 text-center italic">Elegance in every square foot</p>
        {error && <p className="text-danger text-sm mb-3 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</p>}
        <label className="block text-xs font-semibold text-gray-500 mb-1">Email</label>
        <input className="border border-gray-300 rounded-lg w-full px-3 py-2.5 mb-4 focus:outline-none focus:ring-2 focus:ring-secondary/60 transition" type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label className="block text-xs font-semibold text-gray-500 mb-1">Password</label>
        <input className="border border-gray-300 rounded-lg w-full px-3 py-2.5 mb-5 focus:outline-none focus:ring-2 focus:ring-secondary/60 transition" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="w-full bg-primary hover:bg-[#2A1550] text-white rounded-lg py-2.5 font-semibold tracking-wide shadow-md transition">Login</button>
        <Link to="/forgot-password" className="block text-center text-sm text-secondary/80 hover:text-secondary mt-5 transition">Forgot password?</Link>
      </form>
    </div>
  );
}
