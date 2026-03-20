import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';
import Layout from '../components/Layout';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    companyName: '', visitDate: '', jobRole: '', packageLPA: '', minCGPA: '', eligibleDepartments: ''
  });

  const fetchCompanies = async () => {
    try {
      const { data } = await api.get('/companies');
      setCompanies(data);
    } catch (error) {
      toast.error('Failed to fetch companies');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        eligibleDepartments: typeof formData.eligibleDepartments === 'string' 
          ? formData.eligibleDepartments.split(',').map(d => d.trim()) 
          : formData.eligibleDepartments
      };
      
      if (editingId) {
        await api.put(`/companies/${editingId}`, payload);
        toast.success('Company updated successfully');
      } else {
        await api.post('/companies', payload);
        toast.success('Company added successfully');
      }
      setShowModal(false);
      resetForm();
      fetchCompanies();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Action failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      try {
        await api.delete(`/companies/${id}`);
        toast.success('Company deleted');
        fetchCompanies();
      } catch (error) {
        toast.error('Failed to delete company');
      }
    }
  };

  const openEdit = (company) => {
    setEditingId(company._id);
    setFormData({
      ...company,
      visitDate: new Date(company.visitDate).toISOString().split('T')[0],
      eligibleDepartments: company.eligibleDepartments.join(', ')
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ companyName: '', visitDate: '', jobRole: '', packageLPA: '', minCGPA: '', eligibleDepartments: '' });
  };

  return (
    <Layout title="Manage Companies">
      <div className="flex justify-end mb-6">
        <button 
          onClick={() => { resetForm(); setShowModal(true); }}
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus size={20} /> Add Company Visit
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-600 font-medium text-sm">
                <th className="p-4">Company</th>
                <th className="p-4">Job Role</th>
                <th className="p-4">Package (LPA)</th>
                <th className="p-4">Date</th>
                <th className="p-4">Min CGPA</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" className="p-4 text-center text-gray-500">Loading...</td></tr>
              ) : companies.length === 0 ? (
                <tr><td colSpan="6" className="p-4 text-center text-gray-500">No companies found</td></tr>
              ) : (
                companies.map((company) => (
                  <tr key={company._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium text-gray-900">{company.companyName}</td>
                    <td className="p-4 text-gray-600">{company.jobRole}</td>
                    <td className="p-4 text-green-600 font-medium">{company.packageLPA}</td>
                    <td className="p-4 text-gray-600">{new Date(company.visitDate).toLocaleDateString()}</td>
                    <td className="p-4 text-gray-600">{company.minCGPA}</td>
                    <td className="p-4 flex justify-center gap-3">
                      <button onClick={() => openEdit(company)} className="text-blue-600 hover:text-blue-800 transition-colors"><Edit2 size={18} /></button>
                      <button onClick={() => handleDelete(company._id)} className="text-red-600 hover:text-red-800 transition-colors"><Trash2 size={18} /></button>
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
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center shrink-0">
              <h3 className="text-xl font-bold text-gray-900">{editingId ? 'Edit Company' : 'Add New Company'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="p-6 overflow-y-auto">
              <form id="company-form" onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input required type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Role</label>
                  <input required type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.jobRole} onChange={e => setFormData({...formData, jobRole: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Visit Date</label>
                  <input required type="date" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.visitDate} onChange={e => setFormData({...formData, visitDate: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Package (LPA)</label>
                    <input required type="number" step="0.1" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.packageLPA} onChange={e => setFormData({...formData, packageLPA: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Min CGPA</label>
                    <input required type="number" step="0.01" max="10" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.minCGPA} onChange={e => setFormData({...formData, minCGPA: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Eligible Departments (Comma separated)</label>
                  <input required type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.eligibleDepartments} onChange={e => setFormData({...formData, eligibleDepartments: e.target.value})} placeholder="CSE, IT, ECE" />
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 shrink-0">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
              <button type="submit" form="company-form" className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors">{editingId ? 'Update' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Companies;
