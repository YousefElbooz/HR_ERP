import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, LockKey, EnvelopeSimple } from '@phosphor-icons/react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../lib/api';

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('jane@acme.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      login(response.access_token, response.user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="w-full min-h-screen flex bg-zinc-950 flex-col md:flex-row w-screen">
      {/* Left side: Interactive Visual */}
      <div className="hidden md:flex md:w-1/2 bg-zinc-900 relative overflow-hidden flex-col justify-between p-12 lg:p-24 border-r border-zinc-800">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/3" />
        
        <div className="relative z-10">
          <div className="w-12 h-12 rounded bg-indigo-500 flex items-center justify-center mb-8">
            <span className="text-white font-bold text-2xl">C</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
            Enterprise Resource Planning. <br />
            <span className="text-zinc-500">Uncompromised Security.</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-md">
            Authenticate to access your single-tenant workspace. Your workforce data is encrypted at rest and in transit.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10 w-full max-w-md rounded-2xl bg-zinc-950/50 border border-zinc-800/80 p-6 backdrop-blur-sm refraction-border"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-semibold text-zinc-300 tracking-wider uppercase">System Status: Nominal</span>
          </div>
          <div className="space-y-2 font-mono text-xs text-zinc-500">
            <p className="flex justify-between"><span>VPC Peering:</span> <span className="text-emerald-400">Active</span></p>
            <p className="flex justify-between"><span>Data Center:</span> <span>US-East-1</span></p>
            <p className="flex justify-between"><span>Encryption:</span> <span>AES-256-GCM</span></p>
          </div>
        </motion.div>
      </div>

      {/* Right side: Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-12 lg:p-24 bg-zinc-950 relative">
        <div className="w-full max-w-md">
          <div className="md:hidden w-10 h-10 rounded bg-indigo-500 flex items-center justify-center mb-8">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          
          <h2 className="text-3xl font-bold text-white tracking-tight mb-2">Sign in to Core</h2>
          <p className="text-zinc-400 mb-10">Enter your credentials to access your workspace.</p>

          {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Corporate Email</label>
              <div className="relative">
                <EnvelopeSimple size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-11 pr-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-inner"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Password</label>
                <a href="#" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors">Forgot Password?</a>
              </div>
              <div className="relative">
                <LockKey size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-11 pr-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-inner"
                />
              </div>
            </div>

            <button disabled={isLoading} className="w-full bg-white text-zinc-950 font-bold px-4 py-4 rounded-lg shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50 disabled:hover:-translate-y-0">
              {isLoading ? 'Authenticating...' : 'Authenticate'}
              {!isLoading && <ArrowRight size={18} weight="bold" />}
            </button>
          </form>
          
          <div className="mt-10 text-center">
             <p className="text-sm text-zinc-500">
               Don't have an account?{' '}
               <Link to="/register" className="text-white font-semibold hover:text-indigo-400 transition-colors">
                 Provision a Workspace
               </Link>
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
