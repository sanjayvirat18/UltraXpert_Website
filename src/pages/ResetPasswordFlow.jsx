import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ResetPasswordFlow = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 50 : -50,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 50 : -50,
            opacity: 0
        })
    };

    const handleNext = (e) => {
        e.preventDefault();
        if (step < 3) setStep(step + 1);
        else navigate('/');
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
        else navigate(-1);
    };

    // Content for each step
    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div key="step1" className="w-full space-y-4">
                        <h2 className="text-3xl font-bold text-center text-black dark:text-white mb-2">Verify Email</h2>
                        <p className="text-gray-500 dark:text-[#8E8E93] text-[15px] text-center mb-8">Enter your email to receive OTP</p>

                        <div className="bg-white dark:bg-[#1C1C1E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent rounded-3xl p-6">
                            <label className="text-[14px] font-medium text-gray-500 dark:text-[#8E8E93] ml-1 block mb-2">Email Address</label>
                            <input
                                type="email"
                                className="w-full bg-gray-50 dark:bg-[#2C2C2E] border border-gray-200 dark:border-transparent rounded-xl py-4 px-4 text-black dark:text-white placeholder-gray-400 dark:placeholder-[#8E8E93] focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)] transition-all text-[15px] mb-6"
                                placeholder="Enter your email"
                            />
                            <button
                                onClick={handleNext}
                                className="w-full py-4 px-4 rounded-xl text-white font-semibold text-[17px] bg-[var(--theme-primary)] hover:bg-blue-500 active:scale-[0.98] transition-all"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div key="step2" className="w-full space-y-4">
                        <h2 className="text-3xl font-bold text-center text-black dark:text-white mb-2">Enter OTP</h2>
                        <p className="text-gray-500 dark:text-[#8E8E93] text-[15px] text-center mb-8">Enter the OTP sent to your email</p>

                        <div className="bg-white dark:bg-[#1C1C1E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent rounded-3xl p-6">
                            <label className="text-[14px] font-medium text-gray-500 dark:text-[#8E8E93] ml-1 block mb-2">OTP</label>
                            <input
                                type="text"
                                className="w-full bg-gray-50 dark:bg-[#2C2C2E] border border-gray-200 dark:border-transparent rounded-xl py-4 px-4 text-black dark:text-white placeholder-gray-400 dark:placeholder-[#8E8E93] tracking-widest focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)] transition-all text-[15px] mb-6"
                                placeholder="Enter OTP"
                            />
                            <button
                                onClick={handleNext}
                                className="w-full py-4 px-4 rounded-xl text-white font-semibold text-[17px] bg-[var(--theme-primary)] hover:bg-blue-500 active:scale-[0.98] transition-all"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div key="step3" className="w-full space-y-4">
                        <h2 className="text-3xl font-bold text-center text-black dark:text-white mb-2">Set New Password</h2>
                        <p className="text-gray-500 dark:text-[#8E8E93] text-[15px] text-center mb-8">Enter your new password</p>

                        <div className="bg-white dark:bg-[#1C1C1E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent rounded-3xl p-6 flex flex-col space-y-4">
                            <div>
                                <label className="text-[14px] font-medium text-gray-500 dark:text-[#8E8E93] ml-1 block mb-2">New Password</label>
                                <input
                                    type="password"
                                    className="w-full bg-gray-50 dark:bg-[#2C2C2E] border border-gray-200 dark:border-transparent rounded-xl py-4 px-4 text-black dark:text-white placeholder-gray-400 dark:placeholder-[#8E8E93] focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)] transition-all text-[15px]"
                                    placeholder="Enter new password"
                                />
                            </div>
                            <div className="mb-2">
                                <input
                                    type="password"
                                    className="w-full bg-gray-50 dark:bg-[#2C2C2E] border border-gray-200 dark:border-transparent rounded-xl py-4 px-4 text-black dark:text-white placeholder-gray-400 dark:placeholder-[#8E8E93] focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)] transition-all text-[15px]"
                                    placeholder="Confirm new password"
                                />
                            </div>
                            <button
                                onClick={handleNext}
                                className="w-full py-4 px-4 rounded-xl text-white font-semibold text-[17px] bg-[var(--theme-primary)] hover:bg-blue-500 active:scale-[0.98] transition-all mt-2"
                            >
                                Reset Password
                            </button>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-[#F2F2F7] dark:bg-black text-black dark:text-white p-6 relative overflow-hidden flex justify-center">
            <div className="w-full max-w-md pt-6 flex flex-col items-center">

                {/* Header */}
                <div className="flex items-center mb-16 w-full relative">
                    <button
                        onClick={handleBack}
                        className="w-9 h-9 bg-white dark:bg-[#1C1C1E] shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#2C2C2E] transition-colors absolute left-0 z-20"
                    >
                        <ChevronLeft className="w-5 h-5 text-black dark:text-white pr-0.5" strokeWidth={2.5} />
                    </button>
                    <div className="w-full text-center z-10">
                        <h1 className="text-xl font-bold">Reset Password</h1>
                    </div>
                </div>

                {/* Big Icon */}
                <div className="w-[100px] h-[100px] rounded-full border-[6px] border-[var(--theme-primary)] flex items-center justify-center mb-6 relative bg-white dark:bg-transparent">
                    {/* To mimic the lock with a circular arrow, we can use RotateCcw with a Lock inside it or similar */}
                    <div className="absolute top-0 right-0 transform translate-x-1.5 -translate-y-1.5 bg-[#F2F2F7] dark:bg-black rounded-full w-8 h-8 flex items-center justify-center">
                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-t-[8px] border-[var(--theme-primary)] border-r-[6px] border-r-transparent transform rotate-45" />
                    </div>
                    <div className="bg-[var(--theme-primary)] rounded-md w-8 h-6 relative mt-3 shadow border-2 border-[var(--theme-primary)]">
                        <div className="absolute -top-[14px] left-1/2 -translate-x-1/2 w-4 h-5 border-[3px] border-[var(--theme-primary)] rounded-t-lg border-b-0" />
                    </div>
                </div>

                {/* Content Slider */}
                <div className="w-full relative min-h-[400px]">
                    <AnimatePresence mode="wait" custom={1}>
                        <motion.div
                            key={step}
                            custom={1}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 }
                            }}
                            className="absolute w-full"
                        >
                            {renderStep()}
                        </motion.div>
                    </AnimatePresence>
                </div>

            </div>
        </div>
    );
};

export default ResetPasswordFlow;
