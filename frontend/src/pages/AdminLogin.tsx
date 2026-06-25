import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { login, admin } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (admin) {
      navigate('/admin/dashboard');
    }
  }, [admin, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await api.login({ email, password });
      login(res.token, res.admin);
      navigate('/admin/dashboard');
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 pt-32 pb-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl border border-clinic-primary/5 shadow-sm"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-clinic-primary flex items-center justify-center text-white mx-auto mb-4 shadow-sm">
            <ShieldCheck className="w-6 h-6 text-clinic-gold" />
          </div>
          <h2 className="text-2xl font-serif text-clinic-primary font-bold">Admin Portal</h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Sri Vasavi Dental Clinic</p>
        </div>

        {errorMsg && (
          <div className="bg-rose-50 text-rose-800 p-4 rounded-xl border border-rose-100 text-xs font-medium mb-6">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 text-xs font-medium">
          <div>
            <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl"
                placeholder="admin@srivasavidental.com"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-clinic-primary tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-clinic-gold focus:border-transparent rounded-xl"
                placeholder="••••••••"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-clinic-primary hover:bg-clinic-dark disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-colors"
          >
            {loading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
