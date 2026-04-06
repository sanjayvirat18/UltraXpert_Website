import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Share2, Activity, Clock, User, Hash, CheckCircle2, MoreHorizontal, FileText, ImageIcon, Settings, HelpCircle, ChevronRight, Stethoscope, ClipboardList, Lightbulb } from "lucide-react";
import ProfessionalShare from "../../components/ProfessionalShare";

const PatientReportDetailView = ({ report, onBack }) => {
    const [isSharing, setIsSharing] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-4 px-6 max-w-2xl mx-auto w-full h-full pb-20 md:pb-10 overflow-y-auto no-scrollbar"
        >
            {/* Nav Header */}
            <div className="flex items-center justify-between py-4 mb-4">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center shadow-md dark:shadow-none transition-transform active:scale-95"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <h2 className="text-[17px] font-bold text-black dark:text-white">Patient Report</h2>
                <button className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center opacity-0 cursor-default">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            </div>

            {/* Main Content Area */}
            <div className="space-y-6">
                {/* Hero Section Card - Image & Badge */}
                <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden group shadow-2xl">
                    {/* Background Scan Image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                    {report?.image ? (
                        <img 
                            src={report.image} 
                            alt="Scan Preview" 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                        />
                    ) : (
                        <div className="w-full h-full bg-[#1C1C1E] flex items-center justify-center">
                            <Activity className="w-20 h-20 text-[var(--theme-primary-light)] opacity-20" />
                        </div>
                    )}

                    {/* Overlay Details */}
                    <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col space-y-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-3xl font-black text-white tracking-tight drop-shadow-lg">
                                    {report?.patientName || "Untitled Patient"}
                                </h1>
                                <p className="text-white/70 text-[14px] font-bold tracking-tight mt-0.5 drop-shadow-md">
                                    {report?.age || "N/A"} yrs • {report?.gender || "Unknown"} • {report?.patient_id || report?.id || "N/A"}
                                </p>
                            </div>
                            <div className="bg-[#34C759] text-white px-3 py-1.5 rounded-full text-[12px] font-black uppercase tracking-wider backdrop-blur-md shadow-lg shadow-green-500/30">
                                {report?.status || "Completed"}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Info Grid - Apple-style cards */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white dark:bg-[#1C1C1E] p-4 rounded-[24px] flex flex-col space-y-1 shadow-sm border border-gray-100 dark:border-transparent">
                        <span className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-widest text-center">Scan Type</span>
                        <span className="text-[14px] font-bold text-black dark:text-white text-center whitespace-nowrap overflow-hidden text-ellipsis">{report?.scan_type || report?.scanType || "Scan"}</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] p-4 rounded-[24px] flex flex-col space-y-1 shadow-sm border border-gray-100 dark:border-transparent">
                        <span className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-widest text-center">Modality</span>
                        <span className="text-[14px] font-bold text-black dark:text-white text-center">{report?.modality || "Ultrasound"}</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] p-4 rounded-[24px] flex flex-col space-y-1 shadow-sm border border-gray-100 dark:border-transparent">
                        <span className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-widest text-center">Body Part</span>
                        <span className="text-[14px] font-bold text-black dark:text-white text-center">{report?.body_part || report?.bodyPart || "Unknown"}</span>
                    </div>
                </div>

                {/* Information Sections */}
                <div className="space-y-4">
                    {/* Scan Information */}
                    <SectionBox icon={<ClipboardList className="w-4 h-4 text-blue-500" />} title="Scan Information">
                        <InfoRow label="Referring Doctor" value={report?.doctor_name || "Self-Referred"} />
                        <InfoRow label="Scan Date & Time" value={`${report?.date || "Today"}, ${report?.time || ""}`} />
                        <InfoRow label="Report Status" value={report?.status || "Completed"} color="text-green-500" />
                    </SectionBox>

                    {/* Findings */}
                    <SectionBox icon={<Stethoscope className="w-4 h-4 text-orange-500" />} title="Findings">
                        <p className="text-[15px] text-gray-500 dark:text-[#8E8E93] leading-relaxed font-bold tracking-tight italic p-1">
                            {report?.findings || "Scan enhanced and processed successfully with no abnormal pathology detected in the upper abdomen."}
                        </p>
                    </SectionBox>

                    {/* Impression */}
                    <SectionBox icon={<Activity className="w-4 h-4 text-purple-500" />} title="Impression">
                        <p className="text-[15px] text-gray-500 dark:text-[#8E8E93] leading-relaxed font-bold tracking-tight italic p-1">
                            {report?.impression || "Normal scan with clear visualization of high-quality ultrasound enhancement."}
                        </p>
                    </SectionBox>

                    {/* Recommendations */}
                    <SectionBox icon={<Lightbulb className="w-4 h-4 text-yellow-500" />} title="Recommendations">
                        <p className="text-[15px] text-gray-500 dark:text-[#8E8E93] leading-relaxed font-bold tracking-tight italic p-1">
                            {report?.recommendations || "Routine follow-up as advised. Clinical correlation recommended for final assessment."}
                        </p>
                    </SectionBox>
                </div>

                {/* Final CTA Area */}
                <div className="pt-8 pb-12 flex flex-col space-y-4">
                    <motion.button
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setIsSharing(true)}
                        className="w-full bg-[var(--theme-primary-light)] hover:bg-blue-600 text-white font-black py-5 rounded-[22px] flex items-center justify-center space-x-2 shadow-xl shadow-blue-500/20 shadow-opacity-40 transition-shadow"
                    >
                        <Share2 className="w-5 h-5" fill="currentColor" />
                        <span className="text-[17px]">Share Report</span>
                    </motion.button>
                </div>
            </div>

            {/* Sharing UI Popup */}
            <ProfessionalShare 
                isOpen={isSharing} 
                onClose={() => setIsSharing(false)} 
                report={report}
            />
        </motion.div>
    );
};

// UI Components
const SectionBox = ({ icon, title, children }) => (
    <div className="bg-white dark:bg-[#1C1C1E] rounded-[28px] p-6 shadow-sm border border-gray-100 dark:border-transparent">
        <div className="flex items-center space-x-2.5 mb-5">
            <div className="w-8 h-8 rounded-full bg-gray-50 dark:bg-[#2C2C2E] flex items-center justify-center">
                {icon}
            </div>
            <h3 className="text-[17px] font-black tracking-tight text-black dark:text-white uppercase tracking-wider">{title}</h3>
        </div>
        <div className="space-y-1">
            {children}
        </div>
    </div>
);

const InfoRow = ({ label, value, color = "text-black dark:text-white" }) => (
    <div className="flex justify-between items-center py-2.5 border-b border-gray-50 dark:border-[#2C2C2E] last:border-0">
        <span className="text-[14px] font-bold text-[#8E8E93] tracking-tighter">{label}</span>
        <span className={`text-[14px] font-black ${color} tracking-tight`}>{value}</span>
    </div>
);

export default PatientReportDetailView;
