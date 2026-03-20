import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';
import Layout from '../components/Layout';
import { Plus, Trash2 } from 'lucide-react';

const Placements = () => {
  const [placements, setPlacements] = useState([]);
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  
  const [formData, setFormData] = useState({
    studentId: '', companyId: '', offerStatus: 'Offered', joiningDate: '', packageOffered: ''
  });

  const fetchData = async () => {
    try {
      const [resPlacements, resStudents, resCompanies] = await Promise.all([
        api.get('/placements'),
        api.get('/students?placementStatus=unplaced'), 
        api.get('/companies')
      ]);
      setPlacements(resPlacements.data);
      setStudents(resStudents.data);
      setCompanies(resCompanies.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/placements', formData);
      toast.success('Placement recorded successfully');
      setShowModal(false);
      setFormData({ studentId: '', companyId: '', offerStatus: 'Offered', joiningDate: '', packageOffered: '' });
      fetchData(); 
    } catch (error) {
      toast.error(error.response?.data?.message || 'Action failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this placement record?')) {
      try {
        await api.delete(`/placements/${id}`);
        toast.success('Placement deleted');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete placement');
      }
    }
  };

  return (
    <Layout title="Placement Records">
      <div className="flex justify-end mb-6">
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus size={20} /> Record Placement
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-600 font-medium text-sm">
                <th className="p-4">Student</th>
                <th className="p-4">Company</th>
                <th className="p-4">Package</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="p-4 text-center text-gray-500">Loading...</td></tr>
              ) : placements.length === 0 ? (
                <tr><td colSpan="5" className="p-4 text-center text-gray-500">No placements recorded yet</td></tr>
              ) : (
                placements.map((p) => (
                  <tr key={p._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-gray-900">{p.studentId?.name || 'N/A'}</p>
                      <p className="text-sm text-gray-500">{p.studentId?.rollNo}</p>
                    </td>
                    <td className="p-4 font-medium text-gray-700">{p.companyId?.companyName || 'N/A'}</td>
                    <td className="p-4 text-green-600 font-medium">{p.packageOffered} LPA</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${p.offerStatus === 'Accepted' ? 'bg-green-100 text-green-700' : p.offerStatus === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                        {p.offerStatus}
                      </span>
                    </td>
                    <td className="p-4 flex justify-center">
                      <button onClick={() => handleDelete(p._id)} className="text-red-600 hover:text-red-800 transition-colors"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex flex-col items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-900">Record New Placement</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="p-6 overflow-y-auto">
              <form id="placement-form" onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Student (Unplaced)</label>
                  <select required className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary bg-white" value={formData.studentId} onChange={e => setFormData({...formData, studentId: e.target.value})}>
                    <option value="">-- Choose Student --</option>
                    {students.map(s => <option key={s._id} value={s._id}>{s.name} ({s.rollNo}) - {s.department}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Company</label>
                  <select required className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary bg-white" value={formData.companyId} onChange={e => {
                      const comp = companies.find(c => c._id === e.target.value);
                      setFormData({...formData, companyId: e.target.value, packageOffered: comp ? comp.packageLPA : ''});
                    }}>
                    <option value="">-- Choose Company --</option>
                    {companies.map(c => <option key={c._id} value={c._id}>{c.companyName} - {c.jobRole}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Package Offered (LPA)</label>
                  <input required type="number" step="0.1" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.packageOffered} onChange={e => setFormData({...formData, packageOffered: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select required className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary bg-white" value={formData.offerStatus} onChange={e => setFormData({...formData, offerStatus: e.target.value})}>
                    <option value="Offered">Offered</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Joining Date (Optional)</label>
                  <input type="date" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.joiningDate} onChange={e => setFormData({...formData, joiningDate: e.target.value})} />
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
              <button type="submit" form="placement-form" className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors">Save Placement</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Placements;
