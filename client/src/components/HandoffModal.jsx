import React from 'react';
import { X, Calendar, User, Activity, MapPin } from 'lucide-react';

const HandoffModal = ({ handoff, onClose }) => {
    if (!handoff) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                            {handoff.patientName.charAt(0)}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">{handoff.patientName}</h2>
                            <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                                <span className="flex items-center gap-1">
                                    <MapPin size={14} /> Room {handoff.roomNumber}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Calendar size={14} /> {new Date(handoff.timestamp).toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8 overflow-y-auto custom-scrollbar">
                    <div className="prose prose-slate max-w-none">
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6">
                            <h4 className="flex items-center gap-2 text-slate-700 font-semibold mb-2">
                                <Activity size={18} className="text-blue-500" /> Clinical Status Input
                            </h4>
                            <p className="text-slate-600 italic">"{handoff.clinicalStatus}"</p>
                        </div>

                        <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-gray-100">Generated Summary</h3>
                        <div className="whitespace-pre-line text-slate-700 leading-relaxed">
                            {handoff.summary}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-2xl flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 bg-white border border-gray-200 text-slate-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HandoffModal;
