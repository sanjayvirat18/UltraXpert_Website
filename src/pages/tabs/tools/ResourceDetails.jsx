import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const ResourceDetails = ({ tool, onBack, onOpenTool }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full pb-8 md:pb-10 relative bg-[#F2F2F7] dark:bg-black"
        >
            {/* Header */}
            <div className="w-full flex items-center mb-8 relative">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
                <div className="w-full flex justify-center">
                    <span className="text-[17px] font-bold text-black dark:text-white">{tool.title}</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
                {/* Hero Icon and Titles */}
                <div className="flex items-center space-x-4 mb-8">
                    <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-[#002B4B] flex items-center justify-center border-4 border-white dark:border-[#1C1C1E] shadow-sm">
                        {React.cloneElement(tool.icon, { className: "text-[var(--theme-primary)] w-9 h-9", strokeWidth: 2 })}
                    </div>
                    <div>
                        <h2 className="text-[22px] font-bold text-black dark:text-white leading-tight">{tool.title}</h2>
                        <span className="text-gray-500 dark:text-[#8E8E93] text-[15px]">{tool.tag}</span>
                    </div>
                </div>

                <div className="w-full h-px bg-gray-200 dark:bg-[#2C2C2E] mb-6"></div>

                {/* About this tool */}
                <div className="mb-8">
                    <h3 className="text-[17px] font-bold text-black dark:text-white mb-3">About this Tool</h3>
                    <p className="text-gray-500 dark:text-[#8E8E93] text-[15px] leading-relaxed">
                        {tool.description}
                    </p>
                </div>

                {/* Clinical Usage */}
                {tool.usageSteps && tool.usageSteps.length > 0 && (
                    <div className="bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] rounded-3xl p-6 shadow-sm dark:shadow-none">
                        <h3 className="text-[16px] font-bold text-black dark:text-white mb-4">Clinical Usage</h3>
                        <div className="space-y-4">
                            {tool.usageSteps.map((step, index) => (
                                <div key={index} className="flex space-x-3 items-start">
                                    <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-[#2C2C2E] flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-[13px] font-bold text-black dark:text-white">{index + 1}</span>
                                    </div>
                                    <p className="text-black dark:text-white text-[15px] leading-snug">
                                        {step}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Button */}
            <div className="absolute bottom-6 left-6 right-6 md:bottom-10">
                <button
                    onClick={() => onOpenTool(tool)}
                    className="w-full bg-[var(--theme-primary)] hover:bg-[#0070F0] text-white font-bold py-4 rounded-[16px] transition-colors text-[17px] shadow-sm"
                >
                    Open Tool
                </button>
            </div>
        </motion.div>
    );
};

export default ResourceDetails;
