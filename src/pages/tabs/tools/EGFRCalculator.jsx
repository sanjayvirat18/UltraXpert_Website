import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const Toggle = ({ active, onChange }) => (
    <div
        onClick={onChange}
        className={`w-12 h-7 rounded-full flex items-center p-0.5 cursor-pointer transition-colors duration-300 ${active ? 'bg-[#34C759]' : 'bg-gray-300 dark:bg-[#3A3A3C]'}`}
    >
        <motion.div
            layout
            className="w-6 h-6 bg-white rounded-full shadow-sm"
            animate={{ x: active ? 20 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
    </div>
);

const EGFRCalculator = ({ onBack }) => {
    const [creatinine, setCreatinine] = useState('1');
    const [age, setAge] = useState(45);
    const [isFemale, setIsFemale] = useState(false);
    const [isBlack, setIsBlack] = useState(false);

    // Mock calculation for visual purposes
    const result = 90.5;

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
                    <span className="text-[17px] font-bold text-black dark:text-white">eGFR Calculator</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar w-full flex flex-col pt-4">
                {/* Inputs Section */}
                <div className="w-full mb-8">
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Inputs</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[28px] p-5 flex flex-col">

                        <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white font-medium">Serum Creatinine (mg/dL)</span>
                            <input
                                type="text"
                                value={creatinine}
                                onChange={(e) => setCreatinine(e.target.value)}
                                className="w-16 text-right bg-transparent text-[17px] text-black dark:text-white font-medium outline-none"
                            />
                        </div>

                        <div className="flex justify-between items-center py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white font-medium whitespace-nowrap mr-4">Age (years)</span>
                            <div className="flex-1 flex items-center space-x-3">
                                <div className="relative w-full h-1.5 bg-gray-200 dark:bg-[#3A3A3C] rounded-full flex items-center">
                                    <div className="absolute left-0 h-full bg-[var(--theme-primary)] rounded-full" style={{ width: `${(age / 120) * 100}%` }} />
                                    <input
                                        type="range" min="0" max="120" value={age}
                                        onChange={(e) => setAge(e.target.value)}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    <div className="absolute w-6 h-6 bg-white rounded-full shadow-md transform -translate-x-1/2 pointer-events-none" style={{ left: `${(age / 120) * 100}%` }} />
                                </div>
                                <span className="text-[17px] text-black dark:text-white w-6 text-right font-medium">{age}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center py-4 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white font-medium">Female</span>
                            <Toggle active={isFemale} onChange={() => setIsFemale(!isFemale)} />
                        </div>

                        <div className="flex justify-between items-center pt-4">
                            <span className="text-[17px] text-black dark:text-white font-medium">Black / African American</span>
                            <Toggle active={isBlack} onChange={() => setIsBlack(!isBlack)} />
                        </div>

                    </div>
                </div>

                {/* Result Section */}
                <div className="w-full">
                    <div className="pl-4 mb-2">
                        <span className="text-gray-500 dark:text-[#8E8E93] font-bold text-[15px]">Result</span>
                    </div>
                    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none rounded-[28px] p-5 flex flex-col items-end">
                        <div className="w-full flex justify-between items-center pb-4 border-b border-gray-100 dark:border-[#2C2C2E]/60">
                            <span className="text-[17px] text-black dark:text-white font-medium">eGFR</span>
                            <span className="text-[24px] text-[#34C759] font-bold">{result.toFixed(1)}</span>
                        </div>
                        <span className="text-[13px] text-gray-400 dark:text-[#8E8E93] mt-3">mL/min/1.73m²</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default EGFRCalculator;
