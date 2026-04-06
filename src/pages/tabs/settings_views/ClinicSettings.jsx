import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const ClinicSettings = ({ onBack }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full overflow-y-auto no-scrollbar pb-8 md:pb-10 relative bg-[#F2F2F7] dark:bg-black"
        >
            {/* Header */}
            <div className="w-full flex items-center mb-6 relative">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
            </div>

            <h1 className="text-[28px] font-bold text-black dark:text-white mb-6 leading-tight">
                Clinic Settings
            </h1>

            <div className="flex flex-col space-y-6">
                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Clinic Details</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E]">
                        <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white">City Health Clinic</span>
                        </div>
                        <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white">123 Medical Drive</span>
                        </div>
                        <div className="px-5 py-4">
                            <span className="text-[17px] text-black dark:text-white">contact@cityhealth.com</span>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Branding</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] px-5 py-4 flex items-center justify-between">
                        <span className="text-[17px] text-black dark:text-white">Logo</span>
                        <span className="text-[17px] text-[var(--theme-primary)] cursor-pointer">Upload Logo</span>
                    </div>
                </div>

                <div className="pt-2">
                    <button className="w-full bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] px-5 py-4 flex justify-start items-center cursor-pointer hover:bg-gray-50 dark:hover:bg-[#2C2C2E] transition-colors">
                        <span className="text-[17px] text-[var(--theme-primary)]">Save Changes</span>
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ClinicSettings;
