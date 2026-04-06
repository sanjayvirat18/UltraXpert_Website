import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const SubscriptionView = ({ onBack }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full overflow-y-auto no-scrollbar pb-8 md:pb-10 relative bg-white dark:bg-black"
        >
            {/* Header */}
            <div className="w-full flex items-center mb-10 relative">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-gray-50 dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-100 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar pb-12 w-full flex flex-col items-center">

                <h1 className="text-[32px] font-extrabold text-black dark:text-white mb-4 leading-tight text-center">
                    Subscription
                </h1>

                <h2 className="text-[28px] font-bold text-black dark:text-white mt-4 mb-4 text-center">
                    UltraXpert Pro
                </h2>

                <p className="text-[16px] text-gray-700 dark:text-gray-300 text-center px-4 mb-8">
                    Unlock advanced AI features and unlimited cloud storage.
                </p>

                <div className="w-full bg-[#EAF4FF] dark:bg-[#1C2C3A] rounded-3xl p-6 mb-8 flex flex-col space-y-4">
                    <div className="flex items-center space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-[#34C759] flex-shrink-0" />
                        <span className="text-[16px] text-black dark:text-white">AI Noise Reduction</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-[#34C759] flex-shrink-0" />
                        <span className="text-[16px] text-black dark:text-white">Unlimited Patient Storage</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-[#34C759] flex-shrink-0" />
                        <span className="text-[16px] text-black dark:text-white">Cloud Sync</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-[#34C759] flex-shrink-0" />
                        <span className="text-[16px] text-black dark:text-white">Priority Support</span>
                    </div>
                </div>

                <div className="w-full">
                    <button className="w-full bg-[var(--theme-primary)] text-white rounded-full h-14 font-medium text-[17px] shadow-lg shadow-blue-500/30 hover:bg-blue-600 transition-colors">
                        Upgrade Now - ₹99/mo
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default SubscriptionView;
