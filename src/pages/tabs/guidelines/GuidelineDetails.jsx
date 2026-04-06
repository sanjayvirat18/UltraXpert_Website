import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarDays, CheckCircle2 } from 'lucide-react';

const GuidelineDetails = ({ guideline, onBack }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full pb-8 md:pb-10 relative bg-white dark:bg-black"
        >
            {/* Header */}
            <div className="w-full flex items-center mb-8 relative">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-gray-50 dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <div className="w-full flex justify-center">
                    <span className="text-[17px] font-bold text-black dark:text-white">Guideline Details</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar w-full flex flex-col pt-2 pb-12">

                {/* Title */}
                <h1 className="text-[24px] font-bold text-black dark:text-white mb-3 leading-tight">
                    {guideline.title}
                </h1>

                {/* Date */}
                <div className="flex items-center text-gray-500 dark:text-[#8E8E93] mb-6">
                    <CalendarDays className="w-4 h-4 mr-1.5" />
                    <span className="text-[14px]">Published: {guideline.date}</span>
                </div>

                <div className="w-full h-px bg-gray-200 dark:bg-[#2C2C2E] mb-6"></div>

                {/* Summary */}
                <div className="mb-6">
                    <h3 className="text-[17px] font-bold text-black dark:text-white mb-3">Executive Summary</h3>
                    <p className="text-gray-500 dark:text-[#8E8E93] text-[16px] leading-relaxed">
                        {guideline.summary}
                    </p>
                </div>

                {/* Key Updates */}
                {guideline.keyUpdates && guideline.keyUpdates.length > 0 && (
                    <div className="bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-3xl p-6 mb-8 shadow-sm dark:shadow-none">
                        <h3 className="text-[16px] font-bold text-black dark:text-white mb-4">Key Updates</h3>
                        <div className="space-y-4">
                            {guideline.keyUpdates.map((update, index) => (
                                <div key={index} className="flex space-x-3 items-start">
                                    <CheckCircle2 className="w-5 h-5 text-[#34C759] flex-shrink-0 mt-0.5" />
                                    <span className="text-black dark:text-white text-[15px] leading-snug">
                                        {update}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Full Recommendations */}
                {guideline.recommendations && guideline.recommendations.length > 0 && (
                    <div>
                        <h3 className="text-[17px] font-bold text-black dark:text-white mb-4">Full Recommendations</h3>
                        <div className="space-y-6">
                            {guideline.recommendations.map((rec, index) => (
                                <div key={index} className="flex flex-col">
                                    <span className="text-gray-500 dark:text-[#8E8E93] text-[16px] mb-1">
                                        {rec.title}
                                    </span>
                                    <span className="text-gray-400 dark:text-[#8E8E93] text-[16px] leading-relaxed">
                                        {rec.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default GuidelineDetails;
