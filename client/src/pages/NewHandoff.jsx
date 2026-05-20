import React, { useState } from 'react';
import axios from 'axios';
import { Loader2 } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

const NewHandoff = () => {
  const { updateUser } = useUser();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    patientName: '',
    roomNumber: '',
    clinicalStatus: ''
  });
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('/api/generate-summary', formData);
      setSummary(response.data.summary);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate summary');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">New Shift Handoff</h1>
        <p className="text-slate-500 mt-1">Fill in the details below to generate your handoff summary.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Patient Name</label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                placeholder="e.g. John Doe"
                required
                value={formData.patientName}
                onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Room Number</label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                placeholder="e.g. 304B"
                required
                value={formData.roomNumber}
                onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Clinical Status</label>
            <textarea
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all h-32"
              placeholder="Describe current condition, vitals, etc..."
              required
              value={formData.clinicalStatus}
              onChange={(e) => setFormData({ ...formData, clinicalStatus: e.target.value })}
            ></textarea>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors shadow-lg shadow-blue-200 flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin w-4 h-4" /> : null}
              {loading ? 'Generating...' : 'Generate Handoff Summary'}
            </button>
          </div>
        </form>

        {summary && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 h-fit">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Generated Summary
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(summary);
                  alert('Copied to clipboard!');
                }}
                className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 text-slate-600 font-medium transition-colors"
              >
                Copy
              </button>
            </h3>
            <div className="prose prose-sm text-slate-600 whitespace-pre-line">
              {summary}
            </div>
            <div className="flex gap-3 justify-end mt-4 pt-4 border-t border-slate-200">
              <button
                onClick={() => {
                  const newName = window.prompt("Enter Incoming Nurse Name:");
                  if (newName) {
                    updateUser({ name: newName });
                    alert(`Shift handed over to ${newName}. Logging out current session...`);
                    navigate('/'); // Simple redirect to dashboard
                  }
                }}
                className="px-4 py-2 text-blue-600 hover:bg-blue-50 font-medium rounded-lg transition-colors border border-blue-200"
              >
                Hand over to Incoming Nurse
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewHandoff;
