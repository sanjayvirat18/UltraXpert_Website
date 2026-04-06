import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BarChart2, FileText } from 'lucide-react';

const EnhancementComplete = ({ imageSrc, onBack, onViewResult, onGenerateReport }) => {
    const [showPopup, setShowPopup] = useState(false);

    const handleViewResult = () => {
        setShowPopup(true);
    };

    const handlePopupOk = () => {
        setShowPopup(false);
        onViewResult();
    };

    return (
        <motion.div
            key="complete"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full pb-24 md:pb-10"
        >
            <div className="w-full flex items-center mb-8 relative">
                <button onClick={onBack} className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-200 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent">
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <div className="w-full flex justify-center">
                    <span className="text-[17px] font-bold text-black dark:text-white">Enhancement Complete</span>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center -mt-6">
                <div className="w-full mb-6 relative">
                    <div className="w-full h-[300px] sm:h-[340px] bg-black dark:bg-[#111111] rounded-[24px] overflow-hidden flex items-center justify-center shadow-lg relative group border border-gray-200 dark:border-gray-800">
                        <img src={imageSrc} alt="Enhanced scan" className="w-full h-full object-contain" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    </div>
                </div>

                <p className="text-gray-500 dark:text-[#8E8E93] text-[15px] mb-8 text-center px-4">
                    Your scan has been enhanced successfully.
                </p>
            </div>

            <div className="w-full space-y-4">
                <button
                    onClick={handleViewResult}
                    className="w-full bg-gray-100 dark:bg-[#1C1C1E] border border-gray-200 dark:border-transparent hover:border-gray-300 dark:hover:border-[#2C2C2E] hover:bg-gray-200 dark:hover:bg-[#2C2C2E] text-black dark:text-white font-bold py-4 rounded-[16px] transition-colors flex items-center justify-center space-x-2 text-[17px] shadow-sm dark:shadow-none"
                >
                    <BarChart2 className="w-5 h-5" />
                    <span>View Result</span>
                </button>

                <button
                    onClick={onGenerateReport}
                    className="w-full bg-[var(--theme-primary)] hover:bg-[#0070F0] text-white font-bold py-4 rounded-[16px] transition-colors flex items-center justify-center space-x-2 text-[17px]"
                >
                    <FileText className="w-5 h-5" />
                    <span>Generate Report</span>
                </button>
            </div>

            {/* Popup Modal */}
            <AnimatePresence>
                {showPopup && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-[#1C1C1E] md:dark:bg-[#202022] w-full max-w-xs rounded-[20px] overflow-hidden shadow-2xl border border-gray-200 dark:border-[#2C2C2E] flex flex-col"
                        >
                            <div className="px-6 pb-6 pt-8 text-center flex-col items-center justify-center">
                                <h3 className="text-[18px] font-bold text-black dark:text-white mb-2 leading-tight">View Result</h3>
                                <p className="text-gray-500 dark:text-[#8E8E93] text-[14px] leading-snug">
                                    The enhanced scan has been saved.
                                </p>
                            </div>
                            <div className="border-t border-gray-200 dark:border-[#2C2C2E] flex">
                                <button
                                    onClick={handlePopupOk}
                                    className="flex-1 py-3.5 text-[var(--theme-primary-light)] font-semibold text-[17px] hover:bg-white/5 transition-colors text-center"
                                >
                                    OK
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default EnhancementComplete;
