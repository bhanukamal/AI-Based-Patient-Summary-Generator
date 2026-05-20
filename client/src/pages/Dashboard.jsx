import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Clock, FileText, ChevronRight } from 'lucide-react';
import HandoffModal from '../components/HandoffModal';

const Dashboard = () => {
    const [handoffs, setHandoffs] = useState([]);
    const [selectedHandoff, setSelectedHandoff] = useState(null);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        total: 0,
        pending: 0, // Mock logic for now, or derived from status
        hours: 0 // Mock logic
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await axios.get('/api/handoffs');
            const data = response.data;
            setHandoffs(data);

            // Calculate simple stats
            setStats({
                total: data.length,
                pending: 0, // We could add a 'read/unread' status later
                hours: data.length * 12 // Assumes 12h shifts per handoff
            });
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <h3 className="text-slate-500 text-sm font-medium mb-1">Total Handoffs</h3>
                        <p className="text-3xl font-bold text-slate-800">{stats.total}</p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                        <FileText size={24} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <h3 className="text-slate-500 text-sm font-medium mb-1">Shift Hours Tracked</h3>
                        <p className="text-3xl font-bold text-slate-800">{stats.hours}</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-xl text-green-600">
                        <Clock size={24} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <h3 className="text-slate-500 text-sm font-medium mb-1">Active Patients</h3>
                        <p className="text-3xl font-bold text-slate-800">{stats.total}</p>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-xl text-purple-600">
                        <Activity size={24} />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 min-h-[400px]">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-slate-800">Recent Handoffs</h3>
                    <button onClick={fetchData} className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                        Refresh
                    </button>
                </div>

                {handoffs.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FileText className="text-slate-400" size={32} />
                        </div>
                        <h3 className="text-slate-900 font-medium mb-1">No handoffs yet</h3>
                        <p className="text-slate-500 text-sm">Create your first shift handoff to see it here.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {handoffs.map((handoff) => (
                            <div
                                key={handoff.id}
                                onClick={() => setSelectedHandoff(handoff)}
                                className="group border border-gray-100 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer hover:border-blue-200 bg-white"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold shrink-0">
                                            {handoff.patientName.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-900">{handoff.patientName}</h4>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                                    Room {handoff.roomNumber}
                                                </span>
                                                <span className="text-xs text-slate-400">
                                                    {new Date(handoff.timestamp).toLocaleString()}
                                                </span>
                                            </div>
                                            <p className="text-sm text-slate-600 mt-2 line-clamp-2">
                                                {handoff.clinicalStatus}
                                            </p>
                                        </div>
                                    </div>
                                    <ChevronRight className="text-slate-300 group-hover:text-slate-500 transition-colors" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <HandoffModal
                handoff={selectedHandoff}
                onClose={() => setSelectedHandoff(null)}
            />
        </div>
    );
};

export default Dashboard;
