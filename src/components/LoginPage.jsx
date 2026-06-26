import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Heart, Sparkles, LogIn } from 'lucide-react';

export default function LoginPage({ onNavigate, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAutofill = () => {
    setEmail('asha@foodforward.org.uk');
    setPassword('password123');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    setIsLoading(true);
    setError('');

    // Simulate network delay for premium feel
    setTimeout(() => {
      setIsLoading(false);
      onLogin({
        name: 'Asha',
        organization: 'Food Forward UK',
        email: email,
      });
      onNavigate('browse');
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-slate-900">
      {/* Background Graphic Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-96 h-96 rounded-full bg-emerald-800/25 blur-3xl"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-96 h-96 rounded-full bg-teal-800/25 blur-3xl"></div>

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
          <h2 className="text-xl font-bold text-white mb-6">Welcome Back</h2>
          
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-950/30 border border-red-500/35 text-red-200 text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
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
                  placeholder="name@charity.org"
                  className="w-full pl-10 pr-4 py-3 bg-slate-900/60 border border-slate-800 text-white rounded-xl placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900/30 text-sm"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Password
                </label>
                <a href="#forgot" className="text-xs text-emerald-400 hover:text-emerald-300 font-medium">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-slate-500" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 bg-slate-900/60 border border-slate-800 text-white rounded-xl placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900/30 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Remember & Options */}
            <div className="flex items-center justify-between py-1">
              <label className="flex items-center space-x-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-800 bg-slate-900 text-emerald-600 focus:ring-emerald-950 focus:ring-offset-slate-950 h-4 w-4 cursor-pointer"
                />
                <span className="text-xs text-slate-400 select-none">Remember this device</span>
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-emerald-800 hover:bg-emerald-700 active:bg-emerald-900 text-white font-semibold rounded-xl text-sm shadow-lg shadow-emerald-950/30 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <LogIn className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Autofill */}
          <div className="mt-6 pt-5 border-t border-slate-900/80 text-center">
            <button
              onClick={handleAutofill}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-900/50 hover:bg-emerald-900/30 text-emerald-400 text-xs transition"
            >
              <Sparkles className="h-3 w-3" />
              <span>Autofill Demo Account</span>
            </button>
          </div>
        </div>

        {/* Footer Navigation */}
        <p className="text-center mt-6 text-xs text-slate-500">
          Don't have an account?{' '}
          <button
            onClick={() => onNavigate('register')}
            className="text-emerald-400 hover:underline font-semibold"
          >
            Create an organization profile
          </button>
        </p>
      </div>
    </div>
  );
}
