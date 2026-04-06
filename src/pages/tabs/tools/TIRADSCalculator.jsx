import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronsUpDown } from 'lucide-react';

const DropdownRow = ({ label, value }) => (
    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[28px] p-5 flex items-center justify-between cursor-pointer">
        <span className="text-[17px] text-black dark:text-white font-medium">{label}</span>
        <div className="flex items-center space-x-1">
            <span className="text-[17px] text-[var(--theme-primary)]">{value}</span>
            <ChevronsUpDown className="w-4 h-4 text-[var(--theme-primary)]" />
        </div>
    </div>
);

const TIRADSCalculator = ({ onBack }) => {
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
                    <span className="text-[17px] font-bold text-black dark:text-white">TIRADS Calc</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar w-full flex flex-col pt-4 space-y-6 pb-12">

                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Composition</span>
                    </div>
                    <DropdownRow label="Type" value="Cystic (0)" />
                </div>

                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Echogenicity</span>
                    </div>
                    <DropdownRow label="Level" value="Anechoic (0)" />
                </div>

                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Shape</span>
                    </div>
                    <DropdownRow label="Orientation" value="Wider than tall (0)" />
                </div>

                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Margin</span>
                    </div>
                    <DropdownRow label="Type" value="Smooth (0)" />
                </div>

                <div>
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Assessment</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[28px] p-5 flex flex-col">
                        <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white font-medium">Total Points</span>
                            <span className="text-[17px] text-gray-500 dark:text-[#8E8E93]">0</span>
                        </div>
                        <div className="flex justify-between items-center pt-4">
                            <span className="text-[17px] text-black dark:text-white font-medium">TIRADS Level</span>
                            <span className="text-[17px] text-[#34C759] font-bold">TR1 (Benign)</span>
                        </div>
                    </div>
                </div>

            </div>
        </motion.div>
    );
};

export default TIRADSCalculator;
