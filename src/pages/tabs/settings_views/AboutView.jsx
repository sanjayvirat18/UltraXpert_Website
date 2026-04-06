import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Shield, Smartphone, Stethoscope, Mail, FileText } from 'lucide-react';

const FeatureRow = ({ icon, title, description, isLast }) => (
    <div className={`flex items-start py-4 ${!isLast ? 'border-b border-gray-100 dark:border-[#2C2C2E]/60' : ''}`}>
        <div className="flex-shrink-0 mt-0.5">
            {React.cloneElement(icon, { className: 'w-[22px] h-[22px] text-[var(--theme-primary)]' })}
        </div>
        <div className="ml-4 flex flex-col">
            <span className="text-[17px] font-semibold text-black dark:text-white mb-1">{title}</span>
            <span className="text-[14px] text-gray-500 dark:text-[#8E8E93] leading-snug">{description}</span>
        </div>
    </div>
);

const InfoRow = ({ label, value, isLast }) => (
    <div className={`flex items-center justify-between py-4 ${!isLast ? 'border-b border-gray-100 dark:border-[#2C2C2E]/60' : ''}`}>
        <span className="text-[17px] text-black dark:text-white">{label}</span>
        <span className="text-[17px] text-gray-500 dark:text-[#8E8E93]">{value}</span>
    </div>
);

const AboutView = ({ onBack }) => {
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
                    About
                </h1>
            </div>

            <div className="flex flex-col items-center mb-8">
                <div className="w-[100px] h-[100px] bg-white dark:bg-[#1C1C1E] rounded-3xl shadow-sm border border-gray-100 dark:border-[#2C2C2E] flex flex-col justify-center items-center mb-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-500/10"></div>
                    <Stethoscope className="w-12 h-12 text-[var(--theme-primary)] z-10" />
                </div>
                <h2 className="text-[24px] font-bold text-black dark:text-white mb-2">UltraVision AI</h2>
                <p className="text-center text-[15px] text-gray-500 dark:text-[#8E8E93] max-w-[280px] leading-relaxed">
                    AI-powered ultrasound image enhancement for faster and clearer diagnosis.
                </p>
            </div>

            <div className="flex flex-col space-y-6">
                {/* About the App */}
                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] p-5">
                    <h3 className="text-[17px] font-semibold text-black dark:text-white mb-3">About the App</h3>
                    <p className="text-[15px] text-black dark:text-white leading-relaxed">
                        UltraVision AI is designed to support doctors and healthcare providers by enhancing ultrasound images using AI. The goal is to improve visibility, reduce noise, and help in better interpretation—especially in rural clinics and NGO setups.
                    </p>
                </div>

                {/* Key Features */}
                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] p-5">
                    <h3 className="text-[17px] font-semibold text-black dark:text-white mb-1">Key Features</h3>
                    <div className="flex flex-col">
                        <FeatureRow
                            icon={<Sparkles />}
                            title="AI Enhancement"
                            description="Automatically improves ultrasound image quality."
                        />
                        <FeatureRow
                            icon={<Shield />}
                            title="Privacy Protection"
                            description="Patient data is handled securely and safely."
                        />
                        <FeatureRow
                            icon={<Smartphone />}
                            title="Mobile Friendly"
                            description="Simple and accessible interface for clinics."
                        />
                        <FeatureRow
                            icon={<Stethoscope />}
                            title="Healthcare Support"
                            description="Made for doctors, NGOs and rural healthcare use."
                            isLast
                        />
                    </div>
                </div>

                {/* App Information */}
                <div className="bg-white dark:bg-[#1C1C1E] rounded-[24px] shadow-sm dark:shadow-none border border-gray-200 dark:border-[#2C2C2E] p-5">
                    <h3 className="text-[17px] font-semibold text-black dark:text-white mb-1">App Information</h3>
                    <div className="flex flex-col">
                        <InfoRow label="Version" value="1.0" />
                        <InfoRow label="Build" value="1" />
                        <InfoRow label="Developed By" value="UltraVision Team" isLast />
                    </div>
                </div>

                {/* Support Buttons */}
                <div className="flex flex-col space-y-3 pt-4">
                    <button className="w-full bg-[var(--theme-primary)]/10 dark:bg-[var(--theme-primary)]/20 rounded-2xl py-4 flex justify-center items-center cursor-pointer transition-all transform active:scale-95 hover:bg-[var(--theme-primary)]/20 dark:hover:bg-[var(--theme-primary)]/30">
                        <Mail className="w-5 h-5 text-[var(--theme-primary)] mr-2" />
                        <span className="text-[17px] font-semibold text-[var(--theme-primary)]">Contact Support</span>
                    </button>
                    <button className="w-full bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-[#2C2C2E] shadow-sm rounded-2xl py-4 flex justify-center items-center cursor-pointer transition-all transform active:scale-95 hover:bg-gray-50 dark:hover:bg-[#2C2C2E]">
                        <FileText className="w-5 h-5 text-gray-700 dark:text-gray-300 mr-2" />
                        <span className="text-[17px] font-semibold text-gray-700 dark:text-gray-300">Privacy Policy</span>
                    </button>
                </div>
            </div>

            <div className="mt-12 flex flex-col items-center pb-6">
                <p className="text-gray-400 dark:text-[#5A5A5C] text-[13px] font-medium tracking-wide">
                    Made by <span className="text-[var(--theme-primary)]">UltraVision Team</span>
                </p>
            </div>
        </motion.div>
    );
};

export default AboutView;
