import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const TermsOfServiceView = ({ onBack }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full overflow-y-auto no-scrollbar pb-8 md:pb-10 relative bg-[#F2F2F7] dark:bg-black"
        >
            <div className="w-full flex items-center mb-6 relative justify-center">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <h1 className="text-[19px] font-semibold text-black dark:text-white pb-1 pt-1">
                    Terms
                </h1>
            </div>

            <div className="flex flex-col mb-8 px-2">
                <h1 className="text-[28px] font-bold text-black dark:text-white mb-2 leading-tight">
                    Terms of Service
                </h1>
                <p className="text-[15px] text-gray-400 dark:text-[#5A5A5C] mb-8 font-medium">
                    Last updated: October 2025
                </p>

                <div className="space-y-6">
                    <div>
                        <h2 className="text-[17px] font-bold text-black dark:text-white mb-3">1. Acceptance of Terms</h2>
                        <p className="text-[16px] text-black dark:text-gray-300 leading-relaxed">
                            By accessing and using UltraXpert, you accept and agree to be bound by the terms and provision of this agreement.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-[17px] font-bold text-black dark:text-white mb-3">2. Use License</h2>
                        <p className="text-[16px] text-black dark:text-gray-300 leading-relaxed">
                            Permission is granted to temporarily download one copy of the materials (information or software) on UltraXpert's website for personal, non-commercial transitory viewing only.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-[17px] font-bold text-black dark:text-white mb-3">3. Disclaimer</h2>
                        <p className="text-[16px] text-black dark:text-gray-300 leading-relaxed">
                            The materials on UltraXpert's website are provided 'as is'. UltraXpert makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TermsOfServiceView;
