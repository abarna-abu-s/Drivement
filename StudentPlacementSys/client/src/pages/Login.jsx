import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { GraduationCap, Mail, Lock, Briefcase, Handshake, Trophy, FileText, Building2 } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/login', { email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-deep-space flex flex-col items-center justify-center p-4 relative font-poppins">
      {/* Background Layers */}
      <div className="bg-grid-overlay"></div>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      
      {/* Shooting Stars */}
      <div className="shooting-star" style={{ top: '-10%', left: '80%', animationDelay: '0s' }}></div>
      <div className="shooting-star" style={{ top: '20%', left: '60%', animationDelay: '2s' }}></div>
      <div className="shooting-star" style={{ top: '40%', left: '90%', animationDelay: '4s' }}></div>
      
      {/* Glowing Star Particles */}
      <div className="particles-container">
        {[...Array(30)].map((_, i) => (
          <div 
            key={i} 
            className="particle" 
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${Math.random() * 10 + 10}s`
            }}
          />
        ))}
      </div>
      
      {/* Floating Icons */}
      <Briefcase className="floating-icon text-white" size={48} style={{ top: '15%', left: '10%', animationDelay: '0s' }} />
      <GraduationCap className="floating-icon text-white" size={64} style={{ top: '25%', right: '15%', animationDelay: '2s' }} />
      <Handshake className="floating-icon text-white" size={56} style={{ bottom: '20%', left: '15%', animationDelay: '1s' }} />
      <Trophy className="floating-icon text-white" size={40} style={{ bottom: '30%', right: '10%', animationDelay: '3s' }} />
      <FileText className="floating-icon text-white" size={50} style={{ top: '40%', left: '5%', animationDelay: '4s' }} />
      <Building2 className="floating-icon text-white" size={120} style={{ bottom: '5%', right: '25%', animationDelay: '5s', opacity: 0.05 }} />

      {/* Main Glass Card */}
      <div className="glass-card">
        <div className="flex flex-col items-center mb-8">
          <div className="w-[60px] h-[60px] bg-[#d4af37]/10 rounded-full flex items-center justify-center mb-4 text-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            <GraduationCap size={32} />
          </div>
          <h2 className="text-[24px] font-bold text-white font-poppins text-center">Drivement Admin Portal</h2>
          <p className="text-white/50 text-[14px] mt-2">Welcome back, Administrator</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="glass-label">Email Address</label>
            <div className="glass-input-wrapper">
              <Mail className="glass-input-icon z-10" size={18} />
              <input 
                type="email" 
                required 
                placeholder="admin@college.edu"
                className="glass-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="glass-label">Password</label>
            <div className="glass-input-wrapper">
              <Lock className="glass-input-icon z-10" size={18} />
              <input 
                type="password" 
                required 
                placeholder="••••••••"
                className="glass-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="glass-button mt-4"
          >
            {loading ? <span className="animate-pulse">Signing in...</span> : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-white/50 text-sm">
            Don't have an account? <Link to="/register" className="text-[#d4af37] hover:text-[#fde047] font-medium transition-colors">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
