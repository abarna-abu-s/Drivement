import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, Briefcase, LogOut } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const menuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/students', name: 'Students', icon: <Users size={20} /> },
    { path: '/companies', name: 'Companies', icon: <Building2 size={20} /> },
    { path: '/placements', name: 'Placements', icon: <Briefcase size={20} /> }
  ];

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    window.location.href = '/login';
  };

  return (
    <div className="w-64 bg-white h-screen shadow-md flex flex-col">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-primary">Placement Cell</h1>
      </div>
      <div className="flex-1 py-4">
        <nav className="space-y-1 px-4">
          {menuItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>
      <div className="p-4 border-t">
        <button onClick={handleLogout} className="flex items-center gap-3 text-red-600 w-full px-4 py-2 hover:bg-red-50 rounded-lg transition-colors">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
