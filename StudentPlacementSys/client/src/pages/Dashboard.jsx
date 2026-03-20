import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';
import Layout from '../components/Layout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, Briefcase, Building2, TrendingUp } from 'lucide-react';

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/stats');
        setStats(data);
      } catch (error) {
        toast.error('Failed to fetch statistics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Layout title="Dashboard"><div className="flex h-64 items-center justify-center"><span className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></span></div></Layout>;
  if (!stats) return <Layout title="Dashboard"><div>No data available</div></Layout>;

  return (
    <Layout title="Dashboard Overview">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Students" value={stats.overview.totalStudents} icon={<Users size={24} />} color="bg-blue-500" />
        <StatCard title="Total Companies" value={stats.overview.totalCompanies} icon={<Building2 size={24} />} color="bg-purple-500" />
        <StatCard title="Average Package" value={`${stats.overview.avgPackage} LPA`} icon={<TrendingUp size={24} />} color="bg-green-500" />
        <StatCard title="Highest Package" value={`${stats.overview.maxPackage} LPA`} icon={<Briefcase size={24} />} color="bg-yellow-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Department-wise Placement %</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.deptStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="department" />
                <YAxis unit="%" />
                <Tooltip cursor={{fill: '#f3f4f6'}} />
                <Bar dataKey="placementPercentage" fill="#4F46E5" radius={[4, 4, 0, 0]} name="Placement %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Company-wise Hiring Count</h3>
          <div className="h-72 flex flex-col">
          {stats.companyHiring.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={stats.companyHiring} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="count" nameKey="_id" label>
                  {stats.companyHiring.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">No placements yet</div>
          )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className={`p-4 rounded-lg text-white ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

export default Dashboard;
