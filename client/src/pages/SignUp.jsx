import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Sparkles, Heart } from 'lucide-react';

export default function SignUp() {
  const { signup } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Dynamic password strength scoring
  const calculatePasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: 'None', color: 'bg-slate-200' };
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    const scoreMap = [
      { score: 1, label: 'Weak', color: 'bg-red-400 w-1/4' },
      { score: 2, label: 'Medium', color: 'bg-orange-400 w-2/4' },
      { score: 3, label: 'Good', color: 'bg-indigo-400 w-3/4' },
      { score: 4, label: 'Strong', color: 'bg-emerald-500 w-full' }
    ];

    return scoreMap[score - 1] || { score: 1, label: 'Weak', color: 'bg-red-400 w-1/4' };
  };

  const strength = calculatePasswordStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the Terms and Privacy Policy';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      await signup(name, email, password);
      setLoading(false);
      navigate('/onboarding');
    } catch (err) {
      setLoading(false);
      setErrors({ auth: err.message || 'Failed to create account' });
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white text-indigo-950 font-sans">
      {/* Left side Panel (Illustration & Motivation) */}
      <div className="hidden lg:col-span-5 bg-gradient-to-tr from-indigo-950 to-slate-900 text-white p-12 flex-col justify-between relative overflow-hidden select-none">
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
            "Your recovery journey, one day at a time."
          </blockquote>
          <p className="text-indigo-200/70 text-xs leading-relaxed">
            Register your secure account, set wellness focus goals, log checkins, and access clinical mental resources.
          </p>
        </div>

        {/* Footer */}
        <div className="text-[10px] text-indigo-300/40 font-semibold z-10 tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Refrain Inc.
        </div>
      </div>

      {/* Right side Panel (Form Controls) */}
      <div className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-24 py-8 relative">
        <div className="w-full max-w-md mx-auto flex flex-col gap-6">
          {/* Header */}
          <div className="flex flex-col gap-1.5">
            <div className="lg:hidden flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-lg">
                R
              </div>
              <span className="font-extrabold text-lg tracking-wide">Refrain</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              Create your account
              <Sparkles size={20} className="text-indigo-500" />
            </h2>
            <p className="text-slate-500 text-xs">Join Refrain to start tracking recovery milestones and building habits.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            {errors.auth && (
              <div className="p-3 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl">
                {errors.auth}
              </div>
            )}
            <Input
              label="Full Name"
              placeholder="Alex Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
              required
            />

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
              <Input
                label="Password"
                type="password"
                placeholder="Min 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                autoComplete="new-password"
                required
              />

              {/* Password strength indicator */}
              {password && (
                <div className="flex flex-col gap-1.5 mt-2 select-none">
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
                    <span>Strength</span>
                    <span className="text-indigo-600 font-extrabold">{strength.label}</span>
                  </div>
                  <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-300 ${strength.color}`} />
                  </div>
                </div>
              )}
            </div>

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={errors.confirmPassword}
              autoComplete="new-password"
              required
            />

            {/* Agree Terms */}
            <div className="flex flex-col gap-1 select-none">
              <label className="flex items-start gap-2 text-xs text-slate-600 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer mt-0.5 shrink-0"
                />
                <span className="leading-snug">
                  I agree to the{' '}
                  <a href="#terms" className="text-indigo-600 font-bold hover:underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#privacy" className="text-indigo-600 font-bold hover:underline">
                    Privacy Policy
                  </a>.
                </span>
              </label>
              {errors.agreeTerms && <span className="text-[10px] text-red-500 font-semibold">{errors.agreeTerms}</span>}
            </div>

            <Button
              type="submit"
              loading={loading}
              className="w-full py-3 rounded-xl font-bold mt-2"
            >
              Sign Up
            </Button>
          </form>

          {/* Login link */}
          <p className="text-center text-xs text-slate-500 select-none">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
