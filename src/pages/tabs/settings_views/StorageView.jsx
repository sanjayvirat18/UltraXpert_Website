import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const StorageView = ({ onBack }) => {
    const [autoDelete, setAutoDelete] = useState(false);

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
                Storage
            </h1>

            <div className="flex flex-col space-y-6">
                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Usage</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] p-5">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-[17px] text-black dark:text-white">Used Storage</span>
                            <span className="text-[17px] text-gray-500 dark:text-[#8E8E93]">12.5 GB / 50 GB</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-200 dark:bg-[#3A3A3C] rounded-full overflow-hidden">
                            <div className="h-full bg-[var(--theme-primary)] rounded-full" style={{ width: '25%' }}></div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Options</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E]">
                        <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                            <span className="text-[17px] text-red-500">Clear Cache</span>
                        </div>

                        <div className="px-5 py-4 flex justify-between items-center cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors" onClick={() => setAutoDelete(!autoDelete)}>
                            <span className="text-[17px] text-black dark:text-white">Auto-Delete Old Reports</span>
                            <div className={`w-[46px] h-7 rounded-full flex items-center p-0.5 transition-colors duration-300 ${autoDelete ? 'bg-[#34C759] justify-end' : 'bg-gray-300 dark:bg-[#3A3A3C] justify-start'}`}>
                                <motion.div layout className="w-6 h-6 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default StorageView;
