import React, { useState } from 'react';
import { Mail, Lock, User, Building, ArrowRight, Heart } from 'lucide-react';

export default function RegisterPage({ onNavigate, onRegister }) {
  const [fullName, setFullName] = useState('');
  const [ngoName, setNgoName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !ngoName || !email || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!agreeTerms) {
      setError('You must agree to the terms and privacy policy.');
      return;
    }
    
    setIsLoading(true);
    setError('');

    // Simulate network delay for premium feel
    setTimeout(() => {
      setIsLoading(false);
      onRegister({
        name: fullName,
        organization: ngoName,
        email: email,
      });
      onNavigate('browse');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-slate-900">
      {/* Background Graphic Blobs */}
      <div className="absolute top-[-20%] right-[-10%] w-96 h-96 rounded-full bg-emerald-800/25 blur-3xl"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-96 h-96 rounded-full bg-teal-800/25 blur-3xl"></div>

      <div className="w-full max-w-md animate-slide-in">
        {/* Logo and Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-emerald-950/60 border border-emerald-500/30 rounded-2xl shadow-xl shadow-emerald-950/20 mb-3 backdrop-blur-md">
            <Heart className="h-8 w-8 text-emerald-400 fill-emerald-500/10" />
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Charity Prompt Library
          </h1>
          <p className="text-slate-400 mt-2 text-sm">
            Empowering non-profits with AI-engineered templates
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-slate-950/40 border border-slate-800/80 rounded-3xl p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
          <h2 className="text-xl font-bold text-white mb-6">Create Organization Profile</h2>
          
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-950/30 border border-red-500/35 text-red-200 text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4.5">
            {/* Full Name Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-slate-500" />
                </span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Asha Patel"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-slate-800 text-white rounded-xl placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900/30 text-sm"
                  required
                />
              </div>
            </div>

            {/* NGO Name Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Charity / NGO Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Building className="h-4 w-4 text-slate-500" />
                </span>
                <input
                  type="text"
                  value={ngoName}
                  onChange={(e) => setNgoName(e.target.value)}
                  placeholder="Food Forward UK"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-slate-800 text-white rounded-xl placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900/30 text-sm"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Work Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-slate-500" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="asha@foodforward.org.uk"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-slate-800 text-white rounded-xl placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900/30 text-sm"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-slate-500" />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-slate-800 text-white rounded-xl placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900/30 text-sm"
                  required
                />
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start space-x-2.5 py-1">
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="rounded border-slate-800 bg-slate-900 text-emerald-600 focus:ring-emerald-950 focus:ring-offset-slate-950 h-4 w-4 cursor-pointer mt-0.5"
              />
              <label htmlFor="terms" className="text-xs text-slate-400 select-none leading-relaxed cursor-pointer">
                I agree to the{' '}
                <a href="#terms" className="text-emerald-400 hover:underline">Terms of Service</a>{' '}
                and{' '}
                <a href="#privacy" className="text-emerald-400 hover:underline">Privacy Policy</a>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-emerald-800 hover:bg-emerald-700 active:bg-emerald-900 text-white font-semibold rounded-xl text-sm shadow-lg shadow-emerald-950/30 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Navigation */}
        <p className="text-center mt-6 text-xs text-slate-500">
          Already registered?{' '}
          <button
            onClick={() => onNavigate('login')}
            className="text-emerald-400 hover:underline font-semibold"
          >
            Sign in here
          </button>
        </p>
      </div>
    </div>
  );
}
