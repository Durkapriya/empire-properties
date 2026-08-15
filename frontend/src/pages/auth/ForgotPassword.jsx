import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await resetPassword(email);
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h1 className="text-xl font-bold text-secondary mb-4">Reset Password</h1>
        {sent ? (
          <p className="text-success text-sm">Password reset email sent — check your inbox.</p>
        ) : (
          <>
            <input className="border rounded w-full px-3 py-2 mb-4" type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <button type="submit" className="w-full bg-primary text-white rounded py-2 font-medium">Send Reset Link</button>
          </>
        )}
      </form>
    </div>
  );
}
