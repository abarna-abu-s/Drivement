import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';
import Layout from '../components/Layout';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  
  const [formData, setFormData] = useState({
    name: '', rollNo: '', department: '', cgpa: '', skills: '', email: '', phone: '', resumeLink: ''
  });

  const fetchStudents = async () => {
    try {
      const { data } = await api.get(`/students?search=${search}`);
      setStudents(data);
    } catch (error) {
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/students/${editingId}`, formData);
        toast.success('Student updated successfully');
      } else {
        await api.post('/students', formData);
        toast.success('Student added successfully');
      }
      setShowModal(false);
      resetForm();
      fetchStudents();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Action failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await api.delete(`/students/${id}`);
        toast.success('Student deleted');
        fetchStudents();
      } catch (error) {
        toast.error('Failed to delete student');
      }
    }
  };

  const openEdit = (student) => {
    setEditingId(student._id);
    setFormData({
      ...student,
      skills: student.skills.join(', ')
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ name: '', rollNo: '', department: '', cgpa: '', skills: '', email: '', phone: '', resumeLink: '' });
  };

  return (
    <Layout title="Manage Students">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 p-4 flex justify-between items-center">
        <div className="relative w-64">
          <input 
            type="text" 
            placeholder="Search by name or roll no..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>
        <button 
          onClick={() => { resetForm(); setShowModal(true); }}
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus size={20} /> Add Student
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-600 font-medium text-sm">
                <th className="p-4">Name</th>
                <th className="p-4">Roll No</th>
                <th className="p-4">Department</th>
                <th className="p-4">CGPA</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" className="p-4 text-center text-gray-500">Loading...</td></tr>
              ) : students.length === 0 ? (
                <tr><td colSpan="6" className="p-4 text-center text-gray-500">No students found</td></tr>
              ) : (
                students.map((student) => (
                  <tr key={student._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-500">{student.email}</p>
                    </td>
                    <td className="p-4 text-gray-600">{student.rollNo}</td>
                    <td className="p-4 text-gray-600">{student.department}</td>
                    <td className="p-4 text-gray-600">{student.cgpa}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${student.isPlaced ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {student.isPlaced ? 'Placed' : 'Unplaced'}
                      </span>
                    </td>
                    <td className="p-4 flex justify-center gap-3">
                      <button onClick={() => openEdit(student)} className="text-blue-600 hover:text-blue-800 transition-colors"><Edit2 size={18} /></button>
                      <button onClick={() => handleDelete(student._id)} className="text-red-600 hover:text-red-800 transition-colors"><Trash2 size={18} /></button>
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
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center shrink-0">
              <h3 className="text-xl font-bold text-gray-900">{editingId ? 'Edit Student' : 'Add New Student'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="p-6 overflow-y-auto">
              <form id="student-form" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input required type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
                  <input required type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.rollNo} onChange={e => setFormData({...formData, rollNo: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input required type="email" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input required type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                  <select required className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary bg-white" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})}>
                    <option value="">Select Dept</option>
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                    <option value="EEE">EEE</option>
                    <option value="MECH">MECH</option>
                    <option value="CIVIL">CIVIL</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CGPA</label>
                  <input required type="number" step="0.01" max="10" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.cgpa} onChange={e => setFormData({...formData, cgpa: e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Skills (Comma separated)</label>
                  <input type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} placeholder="React, Node.js, Python" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Resume Link (Optional)</label>
                  <input type="url" className="w-full px-4 py-2 border rounded-lg focus:ring-primary focus:border-primary" value={formData.resumeLink} onChange={e => setFormData({...formData, resumeLink: e.target.value})} />
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 shrink-0">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
              <button type="submit" form="student-form" className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors">{editingId ? 'Update' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Students;
