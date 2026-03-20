import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { ShieldCheck, Mail, Lock, Briefcase, Handshake, Trophy, FileText, Building2, User, CheckCircle2, XCircle, Hash } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [adminId, setAdminId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Password strength logic
  const getStrength = (pw) => {
    let score = 0;
    if (pw.length > 5) score += 33;
    if (pw.length > 8 && /[A-Z]/.test(pw)) score += 33;
    if (pw.length > 8 && /[0-9!@#\$%\^&\*]/.test(pw)) score += 34;
    return score;
  };
  const strength = getStrength(password);
  let strengthColor = 'bg-red-500';
  if (strength > 33) strengthColor = 'bg-yellow-500';
  if (strength > 66) strengthColor = 'bg-green-500';

  const isMatch = confirmPassword.length > 0 && confirmPassword === password;
  const isMismatch = confirmPassword.length > 0 && confirmPassword !== password;

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!isMatch) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/register', { username: name, email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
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
      <ShieldCheck className="floating-icon text-white" size={64} style={{ top: '25%', right: '15%', animationDelay: '2s' }} />
      <Handshake className="floating-icon text-white" size={56} style={{ bottom: '20%', left: '15%', animationDelay: '1s' }} />
      <Trophy className="floating-icon text-white" size={40} style={{ bottom: '30%', right: '10%', animationDelay: '3s' }} />
      <FileText className="floating-icon text-white" size={50} style={{ top: '40%', left: '5%', animationDelay: '4s' }} />
      <Building2 className="floating-icon text-white" size={120} style={{ bottom: '5%', right: '25%', animationDelay: '5s', opacity: 0.05 }} />

      {/* Main Glass Card */}
      <div className="glass-card signup-card">
        <div className="flex flex-col items-center mb-8">
          <div className="w-[60px] h-[60px] bg-[#d4af37]/10 rounded-full flex items-center justify-center mb-4 text-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            <ShieldCheck size={32} />
          </div>
          <h2 className="text-[24px] font-bold text-white font-poppins text-center">Admin Registration</h2>
          <p className="text-white/50 text-[14px] mt-2">Drivement Admin Portal</p>
        </div>
        
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="glass-label">Full Name</label>
              <div className="glass-input-wrapper">
                <User className="glass-input-icon z-10" size={18} />
                <input 
                  type="text" 
                  required 
                  placeholder="John Doe"
                  className="glass-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="glass-label">Admin ID</label>
              <div className="glass-input-wrapper">
                <Hash className="glass-input-icon z-10" size={18} />
                <input 
                  type="text" 
                  required 
                  placeholder="ADM-001"
                  className="glass-input"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                />
              </div>
            </div>
          </div>
          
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
            {password.length > 0 && (
              <div className="strength-bar-container">
                <div className={`strength-bar ${strengthColor}`} style={{ width: `${strength}%` }}></div>
              </div>
            )}
          </div>

          <div>
            <label className="glass-label">Confirm Password</label>
            <div className="glass-input-wrapper">
              <Lock className="glass-input-icon z-10" size={18} />
              <input 
                type="password" 
                required 
                placeholder="••••••••"
                className={`glass-input ${isMatch ? 'match-success' : ''} ${isMismatch ? 'match-error' : ''}`}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {isMatch && <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500" size={18} />}
              {isMismatch && <XCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500" size={18} />}
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="glass-button mt-6"
          >
            {loading ? <span className="animate-pulse">Creating...</span> : 'Create Admin Account'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-white/50 text-sm">
            Already registered? <Link to="/login" className="text-[#d4af37] hover:text-[#fde047] font-medium transition-colors">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
