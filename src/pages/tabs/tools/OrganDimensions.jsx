import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronDown, ChevronsUpDown } from 'lucide-react';

const OrganDimensions = ({ onBack }) => {
    // For visual match, using hardcoded mock states
    const [organ, setOrgan] = useState('Liver');
    const [ageGroup, setAgeGroup] = useState('Adult');

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full pb-8 md:pb-10 relative bg-[#F2F2F7] dark:bg-black"
        >
            {/* Header */}
            <div className="w-full flex items-center mb-10 relative">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <div className="w-full flex justify-center">
                    <span className="text-[17px] font-bold text-black dark:text-white">Organ Dimensions</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar w-full flex flex-col pt-4">
                {/* Inputs Section */}
                <div className="w-full mb-8">
                    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[28px] p-5 flex flex-col">
                        <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-[#2C2C2E]/60 cursor-pointer">
                            <span className="text-[17px] text-black dark:text-white font-medium">Organ</span>
                            <div className="flex items-center space-x-1">
                                <span className="text-[17px] text-[var(--theme-primary)]">{organ}</span>
                                <ChevronsUpDown className="w-4 h-4 text-[var(--theme-primary)]" />
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-4 cursor-pointer">
                            <span className="text-[17px] text-black dark:text-white font-medium">Age Group</span>
                            <div className="flex items-center space-x-1">
                                <span className="text-[17px] text-[var(--theme-primary)]">{ageGroup}</span>
                                <ChevronsUpDown className="w-4 h-4 text-[var(--theme-primary)]" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reference Values Section */}
                <div className="w-full">
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Reference Values</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[28px] p-5 flex flex-col">
                        <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white font-medium">Normal Length</span>
                            <span className="text-[17px] text-gray-500 dark:text-[#8E8E93]">12 - 15 cm</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white font-medium">Borderline Hepatomegaly</span>
                            <span className="text-[17px] text-gray-500 dark:text-[#8E8E93]">15.5 - 17 cm</span>
                        </div>
                        <div className="flex justify-between items-center pt-4">
                            <span className="text-[17px] text-black dark:text-white font-medium">Hepatomegaly</span>
                            <span className="text-[17px] text-gray-500 dark:text-[#8E8E93]">&gt; 17.5 cm</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default OrganDimensions;
