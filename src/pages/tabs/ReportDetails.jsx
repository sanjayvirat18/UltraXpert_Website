import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, User, Hash, Check, ChevronDown } from 'lucide-react';

const ReportDetails = ({ onBack, onSave }) => {
    const [patientName, setPatientName] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('Male');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            onSave({ patientName, age, gender });
        }, 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col pt-8 px-6 max-w-lg mx-auto w-full h-full pb-8 relative bg-white dark:bg-black"
        >
            {/* Header */}
            <div className="w-full flex items-center mb-10 relative">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#1C1C1E] flex items-center justify-center absolute left-0 z-10 transition-colors hover:bg-gray-200 dark:hover:bg-[#2C2C2E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent"
                >
                    <ArrowLeft className="w-5 h-5 text-black dark:text-white" />
                </button>
            </div>

            <div className="text-center mb-8">
                <h1 className="text-[28px] font-bold tracking-tight mb-2 text-black dark:text-white">Report Details</h1>
                <p className="text-gray-500 dark:text-[#8E8E93] text-[15px]">Enter patient information to generate report</p>
            </div>

            {/* Form Fields */}
            <div className="bg-gray-50 dark:bg-[#1C1C1E] border border-gray-200 dark:border-transparent shadow-sm dark:shadow-none rounded-3xl p-5 space-y-4">
                {/* Patient Name */}
                <div className="bg-white dark:bg-[#0A0A0A] rounded-2xl p-4 flex items-center border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none">
                    <User className="w-5 h-5 text-[var(--theme-primary-light)] mr-3" />
                    <input
                        type="text"
                        placeholder="Patient Name"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        className="bg-transparent text-black dark:text-white w-full outline-none placeholder-gray-400 dark:placeholder-[#3A3A3C] text-[17px] font-medium"
                    />
                </div>

                <div className="flex space-x-4">
                    {/* Age */}
                    <div className="bg-white dark:bg-[#0A0A0A] rounded-2xl p-4 flex items-center flex-1 border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none">
                        <Hash className="w-5 h-5 text-[var(--theme-primary-light)] mr-3" />
                        <input
                            type="number"
                            placeholder="Age"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            className="bg-transparent text-black dark:text-white w-full outline-none placeholder-gray-400 dark:placeholder-[#3A3A3C] text-[17px] font-medium"
                        />
                    </div>

                    {/* Gender Dropdown (Mocked) */}
                    <div
                        className="bg-white dark:bg-[#0A0A0A] rounded-2xl p-4 flex items-center justify-between flex-1 border border-gray-200 dark:border-[#2C2C2E] shadow-sm dark:shadow-none cursor-pointer"
                        onClick={() => setGender(gender === 'Male' ? 'Female' : 'Male')}
                    >
                        <div className="flex items-center">
                            <User className="w-5 h-5 text-[var(--theme-primary-light)] mr-3" />
                            <span className="text-black dark:text-white text-[17px] font-medium">{gender}</span>
                        </div>
                        <ChevronDown className="w-5 h-5 text-black dark:text-white" />
                    </div>
                </div>
            </div>

            <div className="flex-1"></div>

            <button
                onClick={handleSave}
                disabled={!patientName || !age || isSaving}
                className="w-full bg-gray-400 dark:bg-[#8E8E93] hover:bg-gray-500 dark:hover:bg-[#A1A1A6] disabled:opacity-50 transition-colors rounded-2xl py-4 flex items-center justify-center space-x-2 text-white font-bold text-[17px] shadow-sm dark:shadow-none"
            >
                <span>Generate & Save Report</span>
                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-black" strokeWidth={3} />
                </div>
            </button>

            {/* Success Overlay Modal */}
            <AnimatePresence>
                {isSaving && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 rounded-[40px] md:rounded-none flex items-center justify-center bg-black/80 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex flex-col items-center"
                        >
                            <div className="w-24 h-24 bg-[#34C759] rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(52,199,89,0.4)]">
                                <Check className="w-12 h-12 text-white" strokeWidth={4} />
                            </div>
                            <h2 className="text-white text-[24px] font-bold mb-2">Report Saved!</h2>
                            <p className="text-[#8E8E93] text-[16px]">Redirecting to Home...</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default ReportDetails;
