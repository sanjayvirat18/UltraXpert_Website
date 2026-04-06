import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronsUpDown } from 'lucide-react';

const LiverElastography = ({ onBack }) => {
    const [stiffness, setStiffness] = useState(5.0);

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full pb-8 md:pb-10 relative bg-[#F2F2F7] dark:bg-black"
        >
            {/* Header */}
            <div className="w-full flex items-center mb-6 relative">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <div className="w-full flex justify-center">
                    <span className="text-[17px] font-bold text-black dark:text-white">Elastography</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar w-full flex flex-col pt-4 space-y-6 pb-12">

                {/* Etiology Dropdown */}
                <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[28px] p-5 flex items-center justify-between cursor-pointer">
                    <span className="text-[17px] text-black dark:text-white font-medium">Etiology</span>
                    <div className="flex items-center space-x-1">
                        <span className="text-[17px] text-[var(--theme-primary)]">Hepatitis C</span>
                        <ChevronsUpDown className="w-4 h-4 text-[var(--theme-primary)]" />
                    </div>
                </div>

                {/* Measurements Card */}
                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Measurements (kPa)</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[28px] p-5 flex flex-col">
                        <div className="py-2 pb-6 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <div className="relative w-full h-1.5 bg-gray-200 dark:bg-[#3A3A3C] rounded-full flex items-center">
                                <div className="absolute left-0 h-full bg-[var(--theme-primary)] rounded-full" style={{ width: `${(stiffness / 20) * 100}%` }} />
                                <input
                                    type="range" min="0" max="20" step="0.1" value={stiffness}
                                    onChange={(e) => setStiffness(e.target.value)}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                <div className="absolute w-6 h-6 bg-white rounded-full shadow-md transform -translate-x-1/2 pointer-events-none" style={{ left: `${(stiffness / 20) * 100}%` }} />
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-4">
                            <span className="text-[17px] text-black dark:text-white font-medium">Stiffness</span>
                            <span className="text-[17px] text-black dark:text-white font-bold">{Number(stiffness).toFixed(1)} kPa</span>
                        </div>
                    </div>
                </div>

                {/* Interpretation */}
                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Interpretation</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[28px] p-5 flex flex-col">
                        <div className="flex justify-between items-center">
                            <span className="text-[17px] text-black dark:text-white font-medium">Fibrosis Stage</span>
                            <span className="text-[17px] text-[#34C759] font-bold">F0/F1 (No/Mild Fibrosis)</span>
                        </div>
                    </div>
                </div>

            </div>
        </motion.div>
    );
};

export default LiverElastography;
