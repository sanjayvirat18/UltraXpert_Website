import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const PrivacyPolicyView = ({ onBack }) => {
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
                    Privacy Policy
                </h1>
            </div>

            <div className="flex flex-col mb-8 px-2">
                <h1 className="text-[32px] font-bold text-black dark:text-white mb-2 leading-tight">
                    Privacy Policy
                </h1>
                <p className="text-[15px] text-gray-500 dark:text-[#8E8E93] mb-8">
                    Last updated: October 2025
                </p>

                <div className="space-y-6">
                    <div>
                        <h2 className="text-[17px] font-bold text-black dark:text-white mb-3">1. Data Collection</h2>
                        <p className="text-[16px] text-black dark:text-gray-300 leading-relaxed">
                            We collect information you provide directly to us, such as when you create an account, upload content, or communicate with us. This is strictly for medical enhancement purposes.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-[17px] font-bold text-black dark:text-white mb-3">2. Patient Data Security (HIPAA)</h2>
                        <p className="text-[16px] text-black dark:text-gray-300 leading-relaxed">
                            We adhere to HIPAA guidelines to ensure that all patient data is encrypted and stored securely. No data is shared with third parties without explicit consent.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-[17px] font-bold text-black dark:text-white mb-3">3. Usage of Data</h2>
                        <p className="text-[16px] text-black dark:text-gray-300 leading-relaxed">
                            We use the data strictly to provide the enhancement services. We may use anonymized data to improve our AI models if you opt-in.
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default PrivacyPolicyView;
