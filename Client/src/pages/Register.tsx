import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Buildings, User, EnvelopeSimple, LockKey } from '@phosphor-icons/react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../lib/api';

export function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [role, setRole] = useState('company_admin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyId, setCompanyId] = useState('');
  
  const [companies, setCompanies] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (role !== 'company_admin') {
      api.get('/companies').then(setCompanies).catch(console.error);
    }
  }, [role]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const payload: any = { name, email, password, role };
      if (role === 'company_admin') {
        payload.company_name = companyName;
      } else {
        payload.company_id = companyId;
      }

      const response = await api.post('/auth/register', payload);
      login(response.access_token, response.user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex bg-zinc-950 flex-col md:flex-row-reverse w-screen">
      {/* Right side: Interactive Visual */}
      <div className="hidden md:flex md:w-1/2 bg-zinc-900 relative overflow-hidden flex-col justify-between p-12 lg:p-24 border-l border-zinc-800">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none transform -translate-x-1/3 -translate-y-1/3" />
        
        <div className="relative z-10 text-right w-full flex flex-col items-end">
          <div className="w-12 h-12 rounded bg-white flex items-center justify-center mb-8">
            <span className="text-zinc-950 font-bold text-2xl">C</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
            Architected for Scale. <br />
            <span className="text-zinc-500">Built for Trust.</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-md">
            Join your organization or deploy your dedicated instance in minutes. Leverage our multi-region isolated compute to manage your workforce globally.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10 w-full max-w-md self-end rounded-2xl bg-indigo-500/10 border border-indigo-500/20 p-8 backdrop-blur-sm"
        >
          <div className="grid grid-cols-2 gap-6">
            <div>
              <span className="text-3xl font-bold text-white block mb-1">99.99%</span>
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Uptime SLA</span>
            </div>
            <div>
              <span className="text-3xl font-bold text-white block mb-1">SOC 2</span>
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Type II Certified</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Left side: Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-12 lg:p-24 bg-zinc-950 relative overflow-y-auto">
        <div className="w-full max-w-md my-auto">
          <div className="md:hidden w-10 h-10 rounded bg-indigo-500 flex items-center justify-center mb-8">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          
          <h2 className="text-3xl font-bold text-white tracking-tight mb-2">Create Account</h2>
          <p className="text-zinc-400 mb-8">Provision a workspace or join an existing one.</p>

          {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Account Role</label>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
              >
                <option value="company_admin">Company Admin (New Workspace)</option>
                <option value="hr_manager">HR Manager</option>
                <option value="employee">Employee</option>
                <option value="performer">Performer</option>
              </select>
            </div>

            {role === 'company_admin' ? (
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Company Name</label>
                <div className="relative">
                  <Buildings size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input 
                    type="text" 
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all shadow-inner"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Select Company</label>
                <select 
                  required
                  value={companyId}
                  onChange={(e) => setCompanyId(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                >
                  <option value="" disabled>Select a company...</option>
                  {companies.map(c => (
                    <option key={c.id} value={c.id}>{c.name_en}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all shadow-inner"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <EnvelopeSimple size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@acme.com"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all shadow-inner"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Password</label>
              <div className="relative">
                <LockKey size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-11 pr-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all shadow-inner"
                />
              </div>
            </div>

            <button disabled={isLoading} className="w-full bg-indigo-500 text-white font-bold px-4 py-4 rounded-lg shadow-lg hover:shadow-xl hover:bg-indigo-400 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50">
              {isLoading ? 'Processing...' : 'Complete Registration'}
              {!isLoading && <ArrowRight size={18} weight="bold" />}
            </button>
          </form>
          
          <div className="mt-8 text-center">
             <p className="text-sm text-zinc-500">
               Already have an account?{' '}
               <Link to="/login" className="text-white font-semibold hover:text-indigo-400 transition-colors">
                 Sign in
               </Link>
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
