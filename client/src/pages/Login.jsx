import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Sparkles, Heart } from 'lucide-react';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      await login(email, password);
      setLoading(false);
      navigate('/dashboard');
    } catch (err) {
      setLoading(false);
      setErrors({ auth: err.message || 'Invalid email or password' });
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white text-indigo-950 font-sans">
      {/* Left side Panel (Illustration & Motivation) */}
      <div className="hidden lg:col-span-5 bg-gradient-to-tr from-indigo-950 to-slate-900 text-white p-12 flex-col justify-between relative overflow-hidden select-none">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />

        {/* Logo */}
        <div className="flex items-center gap-2.5 z-10">
          <div className="w-8 h-8 rounded-xl bg-white text-indigo-950 flex items-center justify-center font-black text-lg">
            R
          </div>
          <span className="font-extrabold text-lg tracking-wide">Refrain</span>
        </div>

        {/* Motivation quote */}
        <div className="flex flex-col gap-6 max-w-sm z-10 my-auto">
          <div className="w-10 h-10 rounded-xl bg-indigo-900/40 text-indigo-300 border border-indigo-800/50 flex items-center justify-center">
            <Heart size={20} />
          </div>
          <blockquote className="text-2xl font-black leading-tight tracking-tight">
            "Every step forward is a step toward freedom."
          </blockquote>
          <p className="text-indigo-200/70 text-xs leading-relaxed">
            Refrain helps you visualize emotional trends, set wellness boundaries, and remain accountable with professional support networks.
          </p>
        </div>

        {/* Footer */}
        <div className="text-[10px] text-indigo-300/40 font-semibold z-10 tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Refrain Inc.
        </div>
      </div>

      {/* Right side Panel (Form Controls) */}
      <div className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-24 py-12 relative">
        <div className="w-full max-w-md mx-auto flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col gap-2">
            <div className="lg:hidden flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-lg">
                R
              </div>
              <span className="font-extrabold text-lg tracking-wide">Refrain</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Sign in to Refrain
              <Sparkles size={20} className="text-indigo-500" />
            </h2>
            <p className="text-slate-500 text-xs md:text-sm">Enter your credentials below to access your dashboard.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {errors.auth && (
              <div className="p-3 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl">
                {errors.auth}
              </div>
            )}
            <Input
              label="Email Address"
              type="email"
              placeholder="alex@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              autoComplete="email"
              required
            />

            <div>
              <div className="flex items-center justify-between mb-1 select-none">
                <span className="text-xs font-semibold text-slate-700">Password</span>
                <a href="#forgot" className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
                  Forgot password?
                </a>
              </div>
              <Input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                autoComplete="current-password"
                required
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between text-xs select-none">
              <label className="flex items-center gap-2 font-medium text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                Remember me
              </label>
            </div>

            <Button
              type="submit"
              loading={loading}
              className="w-full py-3 rounded-xl font-bold mt-2"
            >
              Sign In
            </Button>
          </form>

          {/* Create account trigger */}
          <p className="text-center text-xs text-slate-500 select-none">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
