import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock, Contact2 } from 'lucide-react';

const PatientsTab = ({ patients, reports, onReportClick }) => {
    const [viewMode, setViewMode] = React.useState('patients'); // 'patients' or 'reports'

    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-2xl mx-auto w-full h-full pb-24 md:pb-10 overflow-y-auto no-scrollbar"
        >
            <div className="flex justify-between items-end mb-8">
                <h1 className="text-[34px] font-bold tracking-tight">
                    {viewMode === 'patients' ? 'Patients' : 'All Reports'}
                </h1>
                <div className="flex bg-gray-200 dark:bg-[#1C1C1E] p-1 rounded-xl">
                    <button 
                        onClick={() => setViewMode('patients')}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'patients' ? 'bg-white dark:bg-[#2C2C2E] shadow-sm text-black dark:text-white' : 'text-gray-500'}`}
                    >
                        LIST
                    </button>
                    <button 
                        onClick={() => setViewMode('reports')}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'reports' ? 'bg-white dark:bg-[#2C2C2E] shadow-sm text-black dark:text-white' : 'text-gray-500'}`}
                    >
                        REPORTS
                    </button>
                </div>
            </div>

            {viewMode === 'patients' ? (
                patients && patients.length > 0 ? (
                    <div className="space-y-3">
                        {patients.map((patient) => (
                            <div key={patient.id} className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] rounded-3xl p-5 flex items-center shadow-sm hover:shadow-md transition-all cursor-pointer group">
                                <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-[#0A1A2F] flex items-center justify-center mr-4 group-hover:scale-105 transition-transform">
                                    <Contact2 className="w-6 h-6 text-[var(--theme-primary-light)]" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-[18px] text-black dark:text-white">{patient.name || patient.full_name}</h4>
                                    <div className="flex items-center space-x-3 mt-1">
                                        <span className="text-[13px] text-gray-500 dark:text-[#8E8E93] font-medium">Age: {patient.age || 'N/A'}</span>
                                        <span className="text-gray-300 dark:text-gray-700">•</span>
                                        <span className="text-[13px] text-gray-500 dark:text-[#8E8E93] font-medium uppercase">{patient.gender || 'Unknown'}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-[11px] font-bold text-gray-400 dark:text-gray-600 block mb-1 uppercase tracking-widest">ID</span>
                                    <span className="text-[13px] font-mono text-gray-500 dark:text-gray-400">{patient.id.substring(0, 8)}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center py-20">
                        <Contact2 className="w-16 h-16 text-gray-300 dark:text-gray-700 mb-4" />
                        <p className="text-gray-500 dark:text-[#8E8E93] text-lg font-medium">No patients in your list yet.</p>
                        <p className="text-gray-400 dark:text-gray-600 text-sm mt-1">Patients you add in the app will appear here.</p>
                    </div>
                )
            ) : (
                reports && reports.length > 0 ? (
                    <div className="space-y-4">
                        {reports.map((report, idx) => (
                            <div key={idx} onClick={() => onReportClick(report)} className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] rounded-3xl p-5 flex items-center shadow-sm relative overflow-hidden group cursor-pointer hover:bg-gray-50 dark:hover:bg-[#252527] transition-all">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden mr-4 bg-[#0A1A2F] border border-[var(--theme-primary-light)]/30 relative flex-shrink-0">
                                    {report.image ? (
                                        <img src={report.image} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                        <Activity className="w-7 h-7 text-[var(--theme-primary-light)] m-auto absolute inset-0" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-[18px] text-black dark:text-white">{report.patientName}</h4>
                                    <div className="bg-blue-50 dark:bg-[#0A1A2F] text-[var(--theme-primary-light)] px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider inline-block mt-1">
                                        Ultrasound Scan
                                    </div>
                                </div>
                                <div className="flex flex-col items-end space-y-2">
                                    <div className="bg-green-50 dark:bg-[#0A2F1A] text-green-600 dark:text-[#32D74B] px-3 py-1 rounded-full text-[12px] font-bold">
                                        {report.status}
                                    </div>
                                    <span className="text-gray-500 dark:text-[#8E8E93] text-[11px] font-medium">{report.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex-1 flex items-center justify-center py-20">
                        <p className="text-gray-500 dark:text-[#8E8E93] text-lg">No reports generated yet.</p>
                    </div>
                )
            )}
        </motion.div>
    );
};

export default PatientsTab;
