import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, ImageIcon, Lightbulb } from 'lucide-react';

const ProfessionalShare = ({ isOpen, onClose, report }) => {
    const [selectedFormat, setSelectedFormat] = React.useState('PDF');

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="bg-white dark:bg-[#1C1C1E] w-full max-w-md rounded-t-[32px] md:rounded-[32px] overflow-hidden shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="relative p-6 flex items-center justify-center border-b border-gray-100 dark:border-[#2C2C2E]">
                        <button
                            onClick={onClose}
                            className="absolute left-6 w-9 h-9 rounded-full bg-gray-100 dark:bg-[#2C2C2E] flex items-center justify-center"
                        >
                            <X className="w-5 h-5 text-black dark:text-white" />
                        </button>
                        <h2 className="text-[18px] font-bold text-black dark:text-white tracking-tight">Share Report</h2>
                    </div>

                    <div className="p-6 space-y-8 max-h-[80vh] overflow-y-auto no-scrollbar">
                        {/* Report Preview */}
                        <div className="bg-white dark:bg-[#2C2C2E] border border-gray-100 dark:border-transparent rounded-[24px] p-4 flex items-center shadow-sm">
                            <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-[#1C2C3C] flex items-center justify-center mr-4 overflow-hidden border border-blue-500/20">
                                {report?.image ? (
                                    <img src={report.image} alt="Report Scan" className="w-full h-full object-cover" />
                                ) : (
                                    <FileText className="w-8 h-8 text-[var(--theme-primary-light)]" />
                                )}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-[17px] font-bold text-black dark:text-white">{report?.patientName || "P23"}</h3>
                                <div className="flex flex-col space-y-1 mt-0.5">
                                    <span className="text-[13px] text-gray-500 dark:text-[#8E8E93] font-medium tracking-tight">
                                        ID: {report?.id || "P-5259"}
                                    </span>
                                    <div className="bg-blue-500/10 text-[var(--theme-primary-light)] px-2.5 py-0.5 rounded-full text-[11px] font-bold w-fit tracking-tight">
                                        Today, 9:30 AM
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Format Selection */}
                        <div className="space-y-4">
                            <h4 className="text-[13px] font-bold text-gray-400 dark:text-[#8E8E93] uppercase tracking-widest pl-1">Select Sharing Format</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => setSelectedFormat('PDF')}
                                    className={`flex flex-col items-center justify-center py-5 rounded-[24px] transition-all border-2 ${selectedFormat === 'PDF' 
                                        ? 'bg-[var(--theme-primary-light)] border-[var(--theme-primary-light)] text-white shadow-lg shadow-blue-500/20' 
                                        : 'bg-white dark:bg-[#2C2C2E] border-gray-100 dark:border-transparent text-gray-500 dark:text-white'}`}
                                >
                                    <FileText className={`w-6 h-6 mb-2 ${selectedFormat === 'PDF' ? 'text-white' : 'text-[var(--theme-primary-light)]'}`} />
                                    <span className={`text-[15px] font-bold ${selectedFormat === 'PDF' ? 'text-white' : 'text-black dark:text-white'}`}>PDF Document</span>
                                </button>
                                <button
                                    onClick={() => setSelectedFormat('IMAGE')}
                                    className={`flex flex-col items-center justify-center py-5 rounded-[24px] transition-all border-2 ${selectedFormat === 'IMAGE' 
                                        ? 'bg-[var(--theme-primary-light)] border-[var(--theme-primary-light)] text-white shadow-lg shadow-blue-500/20' 
                                        : 'bg-white dark:bg-[#2C2C2E] border-gray-100 dark:border-transparent text-gray-500 dark:text-white'}`}
                                >
                                    <ImageIcon className={`w-6 h-6 mb-2 ${selectedFormat === 'IMAGE' ? 'text-white' : 'text-[var(--theme-primary-light)]'}`} />
                                    <span className={`text-[15px] font-bold ${selectedFormat === 'IMAGE' ? 'text-white' : 'text-black dark:text-white'}`}>Image (JPEG)</span>
                                </button>
                            </div>
                        </div>

                        {/* Pro Tip */}
                        <div className="bg-yellow-500/5 rounded-2xl p-4 flex items-start space-x-3 border border-yellow-500/10">
                            <Lightbulb className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                            <p className="text-[13px] text-gray-500 dark:text-[#8E8E93] font-medium leading-tight">
                                PDF format is recommended for professional medical record sharing.
                            </p>
                        </div>
                    </div>

                    {/* Action Button */}
                    <div className="p-6 pt-2 pb-10">
                        <button
                            onClick={onClose}
                            className="w-full bg-[var(--theme-primary-light)] hover:bg-blue-600 text-white font-bold py-5 rounded-[22px] flex items-center justify-center space-x-2 shadow-xl shadow-blue-500/20 transition-transform active:scale-[0.98]"
                        >
                            <FileText className="w-5 h-5" />
                            <span>Share {selectedFormat}</span>
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ProfessionalShare;
