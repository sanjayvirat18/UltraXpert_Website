import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const GestationalAgeCalc = ({ onBack }) => {
    // For visual match, using hardcoded dates but supporting state
    const [lmpDate, setLmpDate] = useState('5 Mar 2026');
    const [validationDate] = useState('10 Dec 2026');
    const [gestationalAge] = useState('0 weeks 0 days');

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
                    <span className="text-[17px] font-bold text-black dark:text-white">Gestational Age Calc</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar w-full flex flex-col pt-4">
                {/* Patient Information Section */}
                <div className="w-full mb-8">
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Patient Information</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-3xl p-5 flex items-center justify-between">
                        <span className="text-[17px] text-black dark:text-white font-medium">Last Menstrual Period (LMP)</span>
                        <div className="bg-gray-100 dark:bg-[#2C2C2E] px-4 py-2 rounded-xl">
                            <span className="text-black dark:text-white text-[15px] font-medium">{lmpDate}</span>
                        </div>
                    </div>
                </div>

                {/* Results Section */}
                <div className="w-full">
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Results</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-3xl p-5 flex flex-col">
                        <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white font-medium">Validation Date</span>
                            <span className="text-[17px] text-gray-400 dark:text-[#8E8E93]">{validationDate}</span>
                        </div>
                        <div className="flex justify-between items-center pt-4">
                            <span className="text-[17px] text-black dark:text-white font-medium">Gestational Age</span>
                            <span className="text-[17px] text-[var(--theme-primary)] font-bold">{gestationalAge}</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default GestationalAgeCalc;
