import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Stethoscope, 
  User, 
  Mail, 
  Lock, 
  LogIn, 
  UserPlus, 
  LayoutDashboard, 
  ClipboardList, 
  MessageSquare, 
  History, 
  LogOut,
  Bell,
  Search,
  HeartPulse,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

/**
 * AUTH COMPONENT
 * Handles Login and Registration toggling
 */
const AuthPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      // Default credentials check
      if (formData.email === 'admin@health.com' && formData.password === 'password123') {
        onLogin({ email: formData.email, name: 'Medical Professional' });
      } else {
        setError('Invalid credentials. Use admin@health.com / password123');
      }
    } else {
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords don't match!");
        return;
      }
      setIsLogin(true);
      setError('Registration successful! Please login.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] flex items-center justify-center p-4 overflow-hidden relative">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200 rounded-full blur-[100px] opacity-50 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-100 rounded-full blur-[100px] opacity-50" />

      <div className="w-full max-w-md bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white p-8 relative z-10 transition-all duration-500">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 mb-4">
            <Activity className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">HealthPredict AI</h1>
          <p className="text-slate-500 text-sm mt-1">
            {isLogin ? 'Welcome back, stay healthy!' : 'Start your health journey today'}
          </p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
          <button onClick={() => setIsLogin(true)} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${isLogin ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>Login</button>
          <button onClick={() => setIsLogin(false)} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${!isLogin ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}>Register</button>
        </div>

        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-xs rounded-lg border border-red-100">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input type="text" placeholder="John Doe" className="w-full pl-10 pr-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm" onChange={(e) => setFormData({...formData, username: e.target.value})} />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input type="email" placeholder="admin@health.com" className="w-full pl-10 pr-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input type="password" placeholder="••••••••" className="w-full pl-10 pr-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            </div>
          </div>

          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 ml-1">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input type="password" placeholder="••••••••" className="w-full pl-10 pr-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm" onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} required />
              </div>
            </div>
          )}

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mt-4">
            {isLogin ? <LogIn size={18}/> : <UserPlus size={18}/>}
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};

/**
 * SIDEBAR COMPONENT
 */
const Sidebar = ({ user, onLogout }) => {
  const menuItems = [
    { icon: <LayoutDashboard size={20}/>, label: 'Dashboard', active: true },
    { icon: <Stethoscope size={20}/>, label: 'Symptom Checker' },
    { icon: <History size={20}/>, label: 'Medical History' },
    { icon: <MessageSquare size={20}/>, label: 'AI Health Chat' },
    { icon: <User size={20}/>, label: 'Profile Settings' },
  ];

  return (
    <aside className="w-72 bg-white border-r border-slate-100 h-screen hidden md:flex flex-col p-6 fixed left-0 top-0">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-md">
          <Activity className="text-white w-6 h-6" />
        </div>
        <span className="font-bold text-xl text-slate-800">HealthPredict</span>
      </div>
      <nav className="flex-1 space-y-2">
        {menuItems.map((item, idx) => (
          <button key={idx} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${item.active ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}>
            {item.icon} <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="pt-6 border-t border-slate-100">
        <div className="flex items-center gap-3 px-4 mb-6">
          <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold">{user?.name?.[0]}</div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold truncate">{user?.name}</span>
            <span className="text-xs text-slate-400 truncate">{user?.email}</span>
          </div>
        </div>
        <button onClick={onLogout} className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all font-medium">
          <LogOut size={20}/> Logout
        </button>
      </div>
    </aside>
  );
};

/**
 * DASHBOARD COMPONENT
 */
const Dashboard = ({ user }) => (
  <main className="flex-1 md:ml-72 bg-[#f8fafc] min-h-screen p-4 md:p-8">
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Health Overview</h2>
        <p className="text-slate-500">Welcome back, {user?.name.split(' ')[0]}!</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search reports..." className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-full text-sm outline-none w-64" />
        </div>
        <button className="p-2 bg-white border border-slate-200 rounded-full text-slate-500 relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <div className="lg:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-100">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-2">Check Your Health Status</h3>
          <p className="text-blue-100 mb-8 max-w-sm">Select symptoms and get an ML-based diagnosis instantly.</p>
          <button className="px-6 py-3 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all flex items-center gap-2">
            Start Diagnosis <ChevronRight size={18}/>
          </button>
        </div>
        <Stethoscope className="absolute right-[-20px] bottom-[-20px] w-64 h-64 text-white/10 rotate-[-15deg]" />
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
        <h4 className="font-bold text-slate-800 mb-4">Activity Summary</h4>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg text-emerald-600"><HeartPulse size={20}/></div>
              <div>
                <p className="text-xs text-emerald-800 font-medium">Recent Prediction</p>
                <p className="text-sm font-bold">Common Cold</p>
              </div>
            </div>
            <span className="text-[10px] text-emerald-600 bg-white px-2 py-1 rounded-full font-bold">2d ago</span>
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { icon: <ShieldCheck className="text-orange-500" />, title: 'Health Tips', desc: 'Improve immunity' },
        { icon: <Activity className="text-blue-500" />, title: 'Vitals Log', desc: 'Track heart rate' },
        { icon: <Zap className="text-purple-500" />, title: 'Doctor Suggest', desc: 'Find specialists' },
        { icon: <User className="text-emerald-500" />, title: 'History', desc: 'Review past data' },
      ].map((f, i) => (
        <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 hover:shadow-md transition-all cursor-pointer">
          <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4">{f.icon}</div>
          <h5 className="font-bold text-slate-800 text-sm">{f.title}</h5>
          <p className="text-xs text-slate-400 mt-1">{f.desc}</p>
        </div>
      ))}
    </div>
  </main>
);

/**
 * MAIN APP
 */
export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mb-4"></div>
      <p className="text-slate-400 text-sm font-medium animate-pulse">Initializing Health Intelligence...</p>
    </div>
  );

  return (
    <div className="antialiased">
      {user ? (
        <div className="flex min-h-screen">
          <Sidebar user={user} onLogout={() => setUser(null)} />
          <Dashboard user={user} />
        </div>
      ) : (
        <AuthPage onLogin={setUser} />
      )}
    </div>
  );
}